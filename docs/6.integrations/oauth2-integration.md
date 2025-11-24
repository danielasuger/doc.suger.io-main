---
title: OAuth2 Integration
description: Design and implementation details for a generic OAuth 2.0 integration framework.

---

# OAuth 2.0 Generic Integration Design Document

## 1. Executive Summary

This document outlines the design and implementation of a generic OAuth 2.0 integration framework for the marketplace platform. The feature enables users to connect to any OAuth 2.0-compliant service provider (e.g., Salesforce, HubSpot, Oracle CPQ with Azure AD) by configuring standard parameters through the console UI.

The `marketplace-service` backend manages token acquisition, automatic refresh, and secure credential storage using AWS Secrets Manager.

### 1.1. Key Features

- Support for multiple OAuth 2.0 grant types (Client Credentials, Authorization Code, Refresh Token)
- Dynamic form-based configuration in the console frontend
- Secure credential storage using AWS Secrets Manager
- Automatic token acquisition, expiration checking, and refresh management
- Extensible architecture for supporting various OAuth 2.0 providers

---

## 2. System Architecture

### 2.1. Component Overview

- **Console Frontend**: Vue 3/Vuetify app for users to create and manage OAuth 2.0 integrations.
- **Marketplace Service (Backend)**:
    - `OAuth2Handler`: Core service for token management.
    - Integration Package: Retrieves integration metadata and credentials.
- **PostgreSQL Database**: Stores non-sensitive integration metadata.
- **AWS Secrets Manager**: Securely stores sensitive credentials.

### 2.2. Data Flow: Token Acquisition

1. Service calls `GetAccessToken()`.
2. Handler checks if the token in `OAuth2Integration.Credential` (from AWS Secrets Manager) is expired (5-min buffer).
     - **If Not Expired**: Return cached access token.
     - **If Expired**:
         - If `refresh_token` exists, attempt refresh.
         - If no `refresh_token` or refresh fails, acquire new token using grant type.
3. Persist new token response to AWS Secrets Manager.
4. Return new access token to client.

```
[Client Service] → [Marketplace Backend] → [AWS Secrets Manager]
             ↑                   ↓
     [PostgreSQL] ← [Integration Metadata]
```

### 2.3. Data Flow: Integration Creation

1. User submits OAuth 2.0 config via Console.
2. Backend validates request.
3. Backend generates unique `secretKey`.
4. Backend acquires initial token to validate credentials.
5. Sensitive credentials stored in AWS Secrets Manager.
6. Non-sensitive metadata stored in PostgreSQL (`identity_integration` table).
7. Success response (sanitized) returned to Console.

---

## 3. Backend Design (marketplace-service)

### 3.1. Data Models

**identity_integration table**  
- `info` JSONB column stores configuration.

```go
// OAuth2Integration is the main configuration struct for OAuth2.
type OAuth2Integration struct {
        GrantType         OAuth2GrantType `json:"grantType,omitempty"`
        TokenURL          string          `json:"tokenUrl,omitempty"`
        ClientID          string          `json:"clientId,omitempty"`
        ClientSecret      string          `json:"clientSecret,omitempty"` // (Only for initial creation)
        Scope             string          `json:"scope,omitempty"`
        TenantID          string          `json:"tenantId,omitempty"`
        AuthorizationURL  string          `json:"authorizationUrl,omitempty"`
        RedirectURI       string          `json:"redirectUri,omitempty"`
        APIBaseURL        string          `json:"apiBaseUrl,omitempty"`
        SecretKey         string          `json:"secretKey,omitempty"`  // (AWS Secrets Manager key)
        Credential        *OAuth2Credential `json:"credential,omitempty"` // (Runtime only)
}

// OAuth2Credential is the runtime credential object stored in AWS Secrets Manager.
type OAuth2Credential struct {
        AccessToken  string     `json:"access_token"`
        TokenType    string     `json:"token_type"`
        ExpiresIn    int64      `json:"expires_in"`
        RefreshToken string     `json:"refresh_token,omitempty"`
        ExpiresAt    *time.Time `json:"expires_at,omitempty"`
        ClientID     string     `json:"client_id,omitempty"`
        TenantID     string     `json:"tenant_id,omitempty"`
}

// IsAccessTokenExpired checks if the token is expired (with a 5-minute buffer).
func (c *OAuth2Credential) IsAccessTokenExpired() bool { ... }
```

### 3.2. OAuth2 Handler

```go
// pkg/handler/oauth2_handler.go
type OAuth2Handler interface {
        // GetAccessToken retrieves a valid access token, automatically refreshing if needed
        GetAccessToken(ctx context.Context, orgID string, integration *structs.OAuth2Integration) (string, error)
        // AcquireToken obtains a new access token using the configured grant type
        AcquireToken(ctx context.Context, integration *structs.OAuth2Integration) (*structs.OAuth2Credential, error)
        // RefreshToken refreshes an access token using a refresh token
        RefreshToken(ctx context.Context, integration *structs.OAuth2Integration) (*structs.OAuth2Credential, error)
}
```

### 3.3. Database Schema (PostgreSQL)

- OAuth2 integrations are stored in the `identity_integration` table.
- Sensitive data is referenced by `secretKey` only.

```json
{
    "oauth2Integration": {
        "secretKey": "org_Yv-FinWtT_integration_OAUTH2_DEFAULT_credential"
    }
}
```

---

## 4. Frontend Design (Console)

### 4.1. Component Structure

- **Oauth2CreateForm.vue**: Dynamic form for configuring OAuth 2.0 parameters.
    - Shows/hides fields based on selected grant type.
    - Visibility toggle for `clientSecret`.
    - Form validation with Vuetify rules.

### 4.2. Form Fields

| Grant Type         | Label              | Required Fields                                             | Optional Fields      |
|--------------------|--------------------|-------------------------------------------------------------|----------------------|
| client_credentials | Client Credentials | tokenUrl, clientId, clientSecret                            | scope, tenantId      |
| authorization_code | Authorization Code | tokenUrl, clientId, clientSecret, authorizationUrl, redirectUri | scope, tenantId      |
| refresh_token      | Refresh Token      | tokenUrl, clientId, refreshToken                            | clientSecret, scope, tenantId |

- `clientId` is labeled as `partnerID` in the UI.
