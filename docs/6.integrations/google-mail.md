---
title: Google Mail
logoUrl: "/img/integration/gmail.svg"
---

 Allow Suger to access your Gmail account to send, receive, and manage emails on your behalf.

---

## Overview
Gmail, Google's email service, offers a comprehensive platform for communication and productivity.
With features like advanced search capabilities, powerful filters, and seamless integration with other Google Workspace tools, 
Gmail is a cornerstone of modern email management.

By integrating Suger with Gmail, users can leverage automation workflows to enhance email productivity. 
Tasks such as sending emails, applying labels for organization, and managing threads can be automated, improving efficiency and enabling customized email workflows tailored to specific needs.



## Create Integration


### Authenticate by OAuth2.0 (Recommended)

1. Click the `Connect Now` button, select `OAuth2.0` as the authentication method, and click `Create`. You will be redirected to the Google OAuth2.0 authentication page.

> <img src="/img/integration/google/google_mail_authentication_method.jpg" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

2. Click the `Allow` button to grant Suger permission to access your Gmail account. This authorization enables Suger to send emails on your behalf.

> <img src="/img/integration/google/google_mail_user_consent.jpg" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

3. After the authorization is granted, you will be redirected to the Suger console. You can see the integration is connected successfully.

4. Verify the integration by clicking the `Verify` button. If the integration is successful, you will see the `Verified` status.


### Authenticate by a Service Account

1. [Create a service account](https://cloud.google.com/iam/service-accounts-create) in your target GCP project for Google Mail integration.
    :::info
    - Grant the service account with the IAM role `Service Account Token Creator` under the GCP project.
    :::
3. [Enable the Gmail API](https://console.cloud.google.com/apis/api/gmail.googleapis.com/metrics) in the same Google project.
2. [Create the service account key](https://cloud.google.com/iam/keys-create-delete#creating), and download the associated JSON file. It is required for the following integration.
4. [Enable G-Suite Domain-wide Delegation](https://developers.google.com/workspace/guides/create-credentials#optional_set_up_domain-wide_delegation_for_a_service_account) for the service account.
    :::info
    - In the "OAuth Scopes" field, only select the scope `https://www.googleapis.com/auth/gmail.send`.
    :::
5. Specify the impersonated email address, select the appropriate scopes configured in the previous step, and store the JSON key file contents within the Suger console integration page.
    :::info
    - Enter the Impersonation Email (an user email from your company) that Suger will impersonate to send emails on behalf of the user. **It MUST be user email, instead of group email**, since the group email can't be impersonated.
    - Select only the scope `https://www.googleapis.com/auth/gmail.send`.
    :::
    
    ><img src="/img/integration/google-mail-integration.jpg" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

## Edit Integration

For security purpose, editing an existing Google Mail integration is not allowed. The practical way is to delete it and then re-create it from beginning.

## Delete Integration
The Google Mail integration can be deleted like all other integrations. Once the deletion is triggered, all integration info including the service account with the key will be deleted immediately & permanently from Suger. No time window or methods to recover. 

:::warning
- To completely delete the integration, please delete the service account and the key as well.
:::

