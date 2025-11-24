---
title: QuickBooks
logoUrl: https://uxfabric.intuitcdn.net/web-app/sh-exp-sbg-app-experience/sbg_ohh_icon.19f2ae89.png
---

Automate work in QuickBooks, and integrate QuickBooks with other applications

---

## Overview

Save yourself the work of writing custom integrations for QuickBooks by connecting Suger to your QuickBooks.

## Create Integration

1. Go to `Settings` and set up `Redirect URIs` in your QuickBooks App, it should be `https://api.suger.cloud/public/integration/quickbooks/oauthCallback`

    > <img src="https://github.com/user-attachments/assets/98d7c2cf-5354-4ffb-bfc3-465334c85d4b" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

2. Find `Client ID` & `Client secret` in `Keys & credentials`. You'll need them in step 4

    > <img src="https://github.com/user-attachments/assets/a01c3e78-a5a4-4168-bf00-2a455de7efd2" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

3. Click the "Connect" button on the "Integrations" page.

4. Fill in your credentials in the popup

    > <img src="https://github.com/user-attachments/assets/349a1c7a-15ba-4613-a622-5f9ce327ecf5" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

5. QuickBooks's authorization page will open up in a new tab, asking you to login (if you haven't yet), and select an account to start the integration.

    > <img src="https://github.com/user-attachments/assets/b6c8a47f-c2d6-4ab5-a4e1-2fa081d7ffad" style={{maxWidth:"400px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />
    > <img src="https://github.com/user-attachments/assets/7c0b91e0-943b-4db9-b6d9-2b9eb6b4fe35" style={{maxWidth:"400px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

6. The integration status will become "Connected". Now locate the QuickBooks integration in the list, and click "Verify".

    > <img src="https://github.com/user-attachments/assets/27030603-d81d-4adf-be10-2a0b76839932" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />
    > <img src="https://github.com/user-attachments/assets/fdaff028-3493-4d0c-b4de-39fa4c9aeb53" style={{maxWidth:"800px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

7. Suger will attempt to read a few opportunities to verify the connection, after which the "Status" will become "Verified".

8. Now you are all set!


## Delete Integration
To delete the integration, simply click the 🗑️ button in the "Integrations" list. We will remove any credentials in our system.
You can also stop the integration by uninstalling the Suger App in your QuickBooks account settings.
