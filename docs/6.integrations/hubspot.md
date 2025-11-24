---
title: HubSpot
logoUrl: https://legal.hubspot.com/hubfs/guidelines_the-sprocket.svg
---

Sync leads & opportunities with HubSpot for co-sell

---

## Overview

Integration with HubSpot enables the bi-directional referral & syncing between HubSpot opportunities and other partners like [APN Customer Engagements Program](https://aws.amazon.com/partners/programs/ace/) and thus makes co-selling possible.

## Prerequisite

It is strongly recommended that you create a user that is dedicated for integration purpose, either for Suger alone or for all integrations.
After integration, all Suger's operation on your HubSpot will be performed by this user.

We need the following permissions:

- `crm.schemas.companies.read`
- `crm.schemas.companies.write`
- `crm.schemas.contacts.read`
- `crm.schemas.contacts.write`
- `crm.schemas.deals.read`
- `crm.schemas.deals.write`
- `crm.objects.companies.read`
- `crm.objects.companies.write`
- `crm.objects.contacts.read`
- `crm.objects.contacts.write`
- `crm.objects.deals.read`
- `crm.objects.deals.write`
- `crm.objects.owners.read`

To satisfy this requirement, you need to ensure the delegation user
has "view" and "edit" permissions on CRM contacts, companies, and deals,
as well as permission to "edit property settings" and "App Marketplace access" for installing the app.

For example, the following permission set would suffice:

> <img src="/img/hubspot/hubspot_user_permissions.png" style={{maxWidth:"1000px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

> <img src="/img/hubspot/hubspot_user_permissions_settings.png" style={{maxWidth:"1000px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

## Create Integration

We created a HubSpot App called "Suger". You can easily complete the integration with the following steps:

1. Click the "Connect" button on the "Integrations" page.

2. HubSpot authorization page will open up in a new tab, asking you to login (if you haven't yet), and select an account to start the integration.

   > <img src="https://user-images.githubusercontent.com/3139481/224772225-db6d13e6-05ba-4edb-965e-36b3b83a2598.png" style={{maxWidth:"500px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

3. Login and select your account, and click "Choose Account".

4. Review the permissions, and click "Connect App".

5. The integration status will become "Created". Now locate the HubSpot integration in the view, and click "Verify".

   > <img src="/img/hubspot/verify_hubspot_integration.png" style={{maxWidth:"1000px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

6. Suger will attempt to read a few opportunities to verify the connection, after which the status will become "Verified" and start working.

7. Now you are all set!

## Delete Integration

To delete the integration, simply click the 🗑️ button in the "Integrations" HubSpot card. We will remove any credentials in our system.
You can also stop the integration by uninstalling the Suger App in your HubSpot account settings.
