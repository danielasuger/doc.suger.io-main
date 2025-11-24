---
title: Salesforce
logoUrl: https://c1.sfdcstatic.com/content/dam/sfdc-docs/www/logos/logo-salesforce.svg
---

Integrate Suger with Salesforce to create private offers, manage contracts, and co-sell across AWS, Azure & GCP Marketplaces directly from your CRM.

## Overview

This guide walks you through integrating Salesforce with Suger, enabling your sales and business teams to:

- **Create marketplace offers** directly from Salesforce opportunities
- **Manage co-sell referrals** within your existing CRM workflow
- **Sync opportunity data** between Salesforce and marketplace platforms
- **Streamline collaboration** between sales teams and marketplace operations

## Prerequisites

- A **Salesforce Administrator** account
- A **Suger organization** account and **API Key**
- Installation link for the **Salesforce package** (Production or Sandbox)

## Installation

### Install the Salesforce Package

Install the Suger package from the [AppExchange](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3u00000RMskLEAT):

1. Click **Get it Now**
   > <img src="/img/integration/salesforce/click-get-it-now.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
2. Log in with your Salesforce Admin account
3. Choose Install in **Production** (or **Sandbox**)
4. Select Install for **Admins Only** / **All Users** / **Specific Profiles**
5. Click Install

### Set Up Integration User

To connect Suger with Salesforce, you need a dedicated Integration User account. This user will authenticate via [OAuth 2.0 Web Server Flow](https://help.salesforce.com/s/articleView?language=en_US&id=sf.remoteaccess_oauth_web_server_flow.htm&type=5) and allow Suger to communicate with your Salesforce org using REST APIs.

Creating a dedicated Integration User ensures:

- Secure and isolated access for API calls
- Easier troubleshooting and monitoring
- No dependency on personal user accounts

#### Choose a License Type

When creating the Integration User, select one of the following license types:

| License Type                       | When to Use                                                              | Notes                                                                                                                        |
| ---------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Salesforce License**             | Required if your field mapping involves **CPQ Quote (`SBQQ__Quote__c`)** | You must also assign a **CPQ license** to the user if you are using CPQ                                                      |
| **Salesforce Integration License** | Recommended in most cases                                                | Free license, limited to API-only users (cannot log in via UI). Use with **Salesforce API Only System Integrations profile** |

#### Create the Integration User

1. In Salesforce Setup, go to **Users** → **New User**.
   > <img src="/img/integration/salesforce/create-user.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
2. Enter a valid email address (required for activation).
3. Assign one of the licenses listed above.
4. For **Salesforce Integration License**, assign the **Salesforce API Only System Integrations** profile.
5. Save and activate the user.

#### Assign Permission Sets

After creating the user, assign the necessary permission sets depending on the license type:

If using **Salesforce License**:

- Assign the **Suger Integrator** permission set.
- Create an additional permission set granting **Read** and **View All** access on:
  - Account
  - Contact
  - Opportunity
  - Any other objects/fields required in your field mapping

If using **Salesforce Integration License**:

- Assign the **Suger Integrator (Salesforce Integration License)** permission set.
- Create a new permission set (with Salesforce API Integration as the license type) granting **Read** and **View All** access on:
  - Account
  - Contact
  - Opportunity
  - Any other objects/fields required in your field mapping
- When creating this permission set, be sure to select **Salesforce API Integration** as the license. Note that it is **Salesforce API Integration**, NOT **Salesforce Integration**.

At this point, your Integration User is ready. You can now proceed to connect Salesforce and Suger via OAuth in the next step.

:::important
Please verify that your new permission set has read and write access to all fields in the **Referral (Suger)** object. You can do this by going to **Setup** → **Users** → **Permission Sets** → **Your new permission set name** → **Object Settings** → Search for **Referral (Suger)** → Make sure to have read and write access to all fields in this object. For object permissions, please make sure **Read**, **Create**, **Edit**, **Delete**, **View All Records**, and **Modify All Records** are enabled.

<img src="/img/integration/salesforce/permissionset_fieldlevel_permissions.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
:::

## Configuration

To enable two-way communication, you need to:

1. Allow Salesforce → Suger (enter Organization ID and API Key in Salesforce).
2. Allow Suger → Salesforce (authorize access via OAuth).

### Configure Salesforce to Access Suger

This step configures Salesforce so it can call Suger APIs.

1. Get your Organization ID and API Key

   - **Organization ID**: found in Suger Console → **Settings** → **[Organization & Users](https://console.suger.io/settings)**
     > <img src="/img/integration/salesforce/suger-orgid.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
   - **API Key**: generate in Suger Console → **Settings** → **API Client**
     - Follow the instructions at [API Client](https://doc.suger.io/get-started/api-client/#create-api-client-with-api-key)

2. Open Suger app in Salesforce

   - In Salesforce, search for Suger under Apps and open it.
     > <img src="/img/integration/salesforce/suger-app.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

3. Enter settings in Salesforce

   - Go to Settings inside the Suger app.
   - Fill in:

     - **Organization ID**
     - **API Endpoint**: `https://api.suger.cloud`
     - **API Key** (check no trailing spaces)

   - Click Save.
     > <img src="/img/integration/salesforce/access-settings.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

### Configure Suger to Access Salesforce

This step configures Suger Console to connect to Salesforce using the Integration User.

1. Go to [Integrations](https://console.dev.suger.io/integrations) in Suger Console

   - Navigate to Integrations → Salesforce.
   - Click Connect Now.
     > <img src="/img/integration/salesforce/connect-now.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

2. Select Environment

   - Enter your **Salesforce Subdomain** (e.g., acme.my.salesforce.com).
   - Check Sandbox if you are connecting to a sandbox org.
     > <img src="/img/integration/salesforce/connect-to-salesforce.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
   - Click Create

Find your **Salesforce Subdomain** in Salesforce Setup → Company Settings → My Domain.

3. Verify the connection

   - Click Verify.
     > <img src="/img/integration/salesforce/connect-verify.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

## User Interface Setup

### Enable Suger Widget on Opportunity Pages

Add the **Suger Opportunity Quick Panel** component to enable Suger features directly on opportunity records:

1. Open Salesforce Setup → Object Manager → Opportunity → Lightning Record Pages.
2. Edit the **Opportunity Record Page**.
3. In the Components panel, search for Suger.
   > <img src="/img/integration/salesforce/search-suger-opportunity-quick-panel.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
4. Drag and drop **Suger Opportunity Quick Panel** onto the page layout.
   > <img src="/img/integration/salesforce/drag-and-drop-the-component.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />
5. Save and activate the page.

When configured, users will see New Offer and Co-sell buttons on Opportunity records.

### Assign User Permissions

Your team will only see the correct Suger buttons if they are assigned the right Permission Set.
Suger provides three permission sets:

| Permission Set               | Visible Features                               | Typical Use Case                           |
| ---------------------------- | ---------------------------------------------- | ------------------------------------------ |
| **Suger User – Marketplace** | Marketplace buttons only (e.g., **New Offer**) | Sales team managing offers                 |
| **Suger User – Cosell**      | Co-sell button only                            | Business development team                  |
| **Suger User**               | All functionalities                            | Power users, admins, or full-feature users |

Example: If Jane Doe is assigned Suger User – Cosell, she will only see the Co-sell button in the Suger Widget.

> <img src="/img/integration/salesforce/cosell-permission.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

#### Custom Permissions

Under the hood, button visibility is controlled by the following Custom Permissions (under the Suger namespace):

- `Create Offer`
- `Create Referral`

## Troubleshooting

If a user still sees the wrong button after assigning the correct permission set:

1. Check the user profile
   - Go to the user’s profile and verify whether Salesforce automatically enabled additional custom permissions when the package was installed.
   - If unnecessary permissions are enabled, uncheck them.
     (screenshot: user profile showing Custom Permissions section)
2. Force refresh the page

   - Ask the user to refresh with Cmd+R (Mac) or Ctrl+Shift+R (Windows).

3. Object / Field-Level Security (FLS)

   - Ensure users have Read/View All permissions on Account, Contact, Opportunity, and any mapped fields.

4. API Only User / Login Access
   - Remember that Salesforce Integration License is API-only; business users need a full Salesforce License + proper Permission Set.

## Removing the Integration

To completely remove the Salesforce integration:

### From Suger Console

1. Navigate to **Suger Console** → **Integrations** → **Salesforce**
2. Click the 🗑️ **Delete** button
3. This removes stored credentials from Suger

### From Salesforce

1. Go to **Setup** → **Connected Apps OAuth Usage**
2. Locate the **Suger Connected App**
3. Click the **User Count** link
4. Click **Revoke** (specific user) or **Revoke All** (all users)

:::note
If the User Count shows 0, the integration has already been fully revoked.
:::
