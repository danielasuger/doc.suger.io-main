---
title: Slack
logoUrl: https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/7aa5fcc8-ede2-40ce-af87-ee818c4b6100/public
---

 Receive instant Suger notifications and alerts in your Slack workspace.

---

## Overview
By connecting with Suger app for Slack in your Slack workspace, you and your team can get instant notifications & alerts as soon as possible if any important sales operations are happening cross your cloud marketplaces.

## Create Integration
In your [Suger Console](https://console.suger.io), navigate to the 'Integrations' panel. On this page, you will see the Slack integration connection status. Click the `Connect` button to install the Suger app for Slack. This will redirect you to Slack's website. If you are not yet logged in to your Slack workspace, you will be prompted to first login.

Once you are authenticated, you will be asked to allow the Suger app for slack to access your workspace. You must provide a Slack channel (e.g. #suger-alerts) created ahead of time to receive Suger notifications in. Click the `Allow` button:

> <img src="https://user-images.githubusercontent.com/98442625/217121795-8d161a25-7490-4019-b3a4-fb4821f73bd9.png" style={{maxWidth:"450px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

Once the installation is complete, you should receive a notification in your Slack workspace that the app was successfully installed. Your browser will be redirected to your Suger console, indicating the Slack integration status as `connected`. Click Verify, your slack channel will receive a verification message from Suger app, and the integration status is updated as `verified`.

:::warning
- If you choose a **private channel** for Suger notifications or set it to private after integrating, you must invite the `Suger app` to the channel; otherwise, the `Suger bot` won't be able to send messages.
- How to invite `Suger app` to the **private channel** is shown below.
:::

> <img src="https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/b619ac7e-eb8e-4fc6-6e2e-264c8344f000/square" style={{maxWidth:"600px",width:"100%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />

## Configure Notification

Once you've connected the Suger app to your Slack workspace, you cannot directly modify the authentication scopes. The recommended approach is to delete the app and then re-install it in the same Slack workspace.

You are allowed to edit the notification configurations below:
- **Enable Notification**: Enable or disable the notification in the Slack channel by toggling the switch.
- **Notification Scope Configs**: You can configure the notification scopes and their corresponding destination slack channels. To add a new scope, click `Add notification scope`.

    ><img src="https://imagedelivery.net/pNNvR2_tZYczcQ3leBU_1A/1bb86311-1659-4a1c-42aa-2fa0bcfdd400/square" style={{maxWidth:"1000px",width:"100%",display:"inline",margin:"0 auto",boxShadow:"5px 5px 5px #eee"}} />

## Delete Integration

The Slack integration can be deleted like all other integrations. Once the deletion is triggered, all integration info including the access token will be deleted immediately & permanently from Suger. No time window or methods to recover. 

:::warning
- To completely delete the integration, please uninstall the Suger app from [your slack workspace](https://app.slack.com/apps-manage/).
:::

## Type of Notifications

Each type of Notifications consists of the **Entity** and **Action**. There are 2 entity types and 7 action types. They are listed below:

|  |  | 
| ---------------- | :-------- |
| `Entity` | The type of the `entity` who can do `action` is one of:<ul><li>`OFFER`</li><li>`ENTITLEMENT`</li></ul>  |
| `Action` | The action performed. Can be one of:<ul><li> `CREATE`: the entity is created.</li><li>`PENDING_START`: the entity `ENTITLEMENT` is pending to start.</li><li>`CANCEL`: the entity is cancelled. </li><li>`PENDING_CANCEL`: the entity `ENTITLEMENT` is pending to be cancelled.</li><li>`SUSPEND`: the entity is suspended, it may be reinstated or cancelled in the future.</li><li>`REINSTATE`: the entity is reinstated from suspended state.</li><li>`UPDATE`: the entity is updated.</li><li>`EXPIRE`: the entity `OFFER` is expired</li><li>`TEST`: for testing purpose only.</li></ul> |

Here is an example of notification you will receive in your Slack channel when a new offer is created:

<img src="https://user-images.githubusercontent.com/98442625/217120659-95accaa6-573b-444b-a44f-9937bd34de50.png" style={{maxWidth:"70%",display:"inline",margin:"0 auto",boxShadow:" 5px 5px 5px #eee"}} />