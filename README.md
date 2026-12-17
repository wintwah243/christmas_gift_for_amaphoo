# Christmas letter and Telegram RSVP

Run `npm install` and `npm run dev` to preview the site. The letter can be opened without a webhook. Replying requires a configured webhook and a private invite link.

## Set up the Make webhook

1. In the new scenario's module search, choose **Webhooks → Custom webhook**. Click **Add** next to **Webhook**, name it **Christmas RSVP**, and save. Leave API key authentication blank for this browser integration. Copy the generated HTTPS URL.
2. Add or detect the three text fields `invite`, `action`, and `answer` in the custom webhook. To detect the fields, put the module into listening mode and POST a sample form with `invite=setup-sample&action=submit&answer=yes` before connecting any sending modules. Save the scenario.

## Create and connect the Telegram bot

1. Open [BotFather](https://t.me/BotFather) in Telegram and send `/newbot`. Choose a display name and an available username that ends in `bot`. Copy the token from BotFather.
2. In a separate temporary Make scenario, choose **Telegram Bot → Watch Updates → Create a webhook → Create a connection**. Name the connection **Christmas RSVP Bot**, paste the token in **Token**, and save the connection and webhook.
3. Click **Run once** in the temporary scenario. Open the bot's private chat in Telegram, press **Start**, and send a message while Make is listening. Open the output bubble above **Watch Updates** and copy **Message → Chat → ID**. Leave the temporary scenario inactive after you have the ID.
4. In the **Christmas RSVP** scenario, use **Telegram Bot → Send a Text Message or Reply** on the submission route. Select the same bot connection. Enter the copied chat ID as a fixed destination and map the incoming `answer` into **Text**. Leave notifications enabled. The token and destination stay in Make.

## Send each reply to Telegram

1. Generate a private invite key by running `openssl rand -hex 32` in Terminal. Save the key for the Make filter and the invitation link.
2. In the **Christmas RSVP** scenario, insert a **Router** between **Custom webhook** and **Telegram Bot**. On the Telegram route, add a filter that checks all three conditions: `invite` equals the private key, `action` equals `submit`, and `answer` equals `yes` or `no`. Map the webhook's `answer` into **Text**, for example `Christmas date reply: [answer]`. Optionally include the current time formatted for `Asia/Yangon`.
3. After **Telegram Bot**, add **Webhooks → Webhook response**. Set **Status** to `200` and **Body** to `{"state":"sent"}`. Put this response after the Telegram module so the site confirms delivery only after Make sends the DM.
4. Add a fallback route from the Router directly to **Webhook response** with **Status** `404` and **Body** `{"state":"invalid"}`. On both response modules, add **Custom headers** `Content-Type: application/json` and `Access-Control-Allow-Origin: https://your-site.onrender.com` with your actual site origin. If using the same webhook locally, return the matching allowed origin and include `Vary: Origin`.
5. Save and activate the scenario with **Immediately as data arrives**. The website sends an HTTPS POST with form fields `invite`, `action=submit`, and `answer`. Each successful submission creates a separate DM, including repeat selections on the same invitation. The flow does not need a Data Store.

For an end-to-end check, use one invite to send **No → Yes → Yes**. Confirm three individual Telegram DMs and that both buttons become available after each request. Try a different, invalid key and confirm no DM is sent.

## Update the existing Render Static Site

1. Make sure the branch connected to Render contains the RSVP code. The repo's `.node-version` selects the Node version verified locally. If the existing Render service has a `NODE_VERSION` override, use `24.17.0` or remove the override to use the repo setting.
2. In the existing site's **Settings**, verify the build command is `npm run build` with Render's default dependency installation, and the publish directory is `dist`. If you disabled automatic dependency installation, use `npm ci && npm run build`.
3. Open the existing site's **Environment → Add variable**. Set the key to `VITE_RSVP_WEBHOOK_URL` and paste the **Custom webhook** HTTPS URL as its value. Choose **Save, rebuild, and deploy** so Vite embeds the URL in the new client build. The public build includes this URL. Keep the Telegram token and chat ID in Make.
4. Open `https://your-site.onrender.com/#invite=YOUR_TEST_KEY` in a browser. Unlock the page, open the letter, submit **No** and then **Yes**, and confirm both DMs. If you used a dedicated test key, replace it in the Make filter before sharing the actual invitation.

For local testing, copy `.env.example` to `.env.local`, set the same variable, and restart Vite. Local env files are ignored by Git. The private invite key authorizes replies, and the birthday prompt serves as a visual gate.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
