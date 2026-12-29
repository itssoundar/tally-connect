# Tally connect: phone prototype and visitor dashboard

A phone prototype where a guide called **Zane** shows how AI Accountant works, then helps the visitor connect Tally. What visitors do, and what they ask Zane, is saved in a Google Sheet. A dashboard reads that sheet.

Built in December 2026. Last updated 29 December 2026.

## Open it

| What | Link |
|---|---|
| Start page | https://itssoundar.github.io/tally-connect/ |
| Phone prototype | https://itssoundar.github.io/tally-connect/v13-phone-player/ |
| Dashboard with made-up data | https://itssoundar.github.io/tally-connect/zane-live/dashboard.html?sample |
| **Dashboard with real data, for sharing** | https://iamsoundar26.github.io/dashboard/ |
| Phone prototype, first live link | https://iamsoundar26.github.io/mobile-onboarding/ |
| Dashboard with real IDs and full questions, only on Soundar's computer | http://127.0.0.1:8030/zane-live/dashboard.html |

The last one needs the local server to be running. See [Run it on a computer](#run-it-on-a-computer).

## Try these in the prototype

1. Pick an example: **Purchase bill**, **Bank statement**, **Sales invoice** or **GST recon**. It plays by itself.
2. At the end, choose what to do next: send the setup link by WhatsApp, email or copy, or invite the accountant. Nothing is really sent.
3. Tap **Talk to Zane** at the bottom to ask a question by voice. If live voice is off or the daily limit is used up, a recorded call plays instead.

## How the parts connect

```
Phone prototype  →  Google script (Code.gs)  →  Gemini voice
                          ↓        ↑
                     Google Sheet  →  Dashboard
```

- The **Google script** lives inside the sheet. It keeps the Gemini key private, starts calls and saves rows.
- The **public prototype** can only add known steps and start a short call. It can never read the sheet.
- The **private dashboard** reads the sheet with a team code that stays on one computer.
- The **public dashboard** has no code. The script gives it a cleaned copy to look at. See [The public dashboard](#the-public-dashboard).

| Folder or file | What it is |
|---|---|
| `v13-phone-player/` | The phone prototype |
| `v13-phone-player/talk-public.js` | The script link used by the live page |
| `v13-phone-player/talk-config.js` | The script link and team code for your computer. **Not in this repo. Never add it.** |
| `zane-live/Code.gs` | The Google script |
| `zane-live/dashboard.html` | The dashboard |
| `zane-live/SETUP.md` | A shorter version of the setup below |

## Set up the Google Sheet

About 15 minutes. Use the Google account that should own the data.

### 1. Get a Gemini key
Open https://aistudio.google.com/apikey, click **Create API key** and copy it.

### 2. Make the sheet private
Create a blank Google Sheet. Click **Share**, and under General access choose **Restricted**. It will hold what people asked.

### 3. Add the script
1. In the sheet, open **Extensions > Apps Script**. This is the menu inside the sheet, not Chrome's extensions.
2. Delete what is there, paste all of [Code.gs](zane-live/Code.gs) and save.

### 4. Add the two secrets
In Apps Script, open **Project Settings** (the gear) **> Script properties** and add:

| Property | Value |
|---|---|
| `GEMINI_API_KEY` | Your key from step 1 |
| `TEAM_CODE` | A long password you make up |

This is the only place the Gemini key goes.

### 5. Create the tabs
In the editor, choose **setup** at the top and click **Run**. Google says the app isn't verified, because it is your own script. Check that the developer is your own account, then choose **Advanced > Go to project** and allow it.

The sheet now has five tabs: Dashboard, Questions, Calls, Visits and Answers.

### 6. Publish the script
1. Click **Deploy > New deployment > Web app**.
2. Set "Execute as" to **Me** and "Who has access" to **Anyone**.
3. Deploy and copy the link that ends in `/exec`.
4. Open that link. It should show `"version":5`.

### 7. Connect the prototype and dashboard
- **On your computer:** create `v13-phone-player/talk-config.js` with this line:
  ```js
  window.ZLIVE={url:'your /exec link',code:'your team code'};
  ```
- **On the live page:** put the same `/exec` link in `v13-phone-player/talk-public.js`. Never put the team code there.

### 8. Check it works
Play an example. A few seconds later, new rows should appear in the **Visits** tab. Then make a short call and look in **Calls** and **Questions**.

## What the sheet saves

| Tab | One row is | Columns |
|---|---|---|
| **Visits** | One step a visitor took | Date and time, Visit ID, Step, Detail, Example, Seconds since opening, Screen size, Source |
| **Calls** | One live call | Call ID, Start time, Length, Example they watched, What they did next, Wants a callback?, Contact, Source |
| **Questions** | One question asked on a call | Date and time, Call ID, Question, Zane's answer, Topic, Language, Answered?, Source |
| **Answers** | One approved answer, filled in by you | Topic, Approved answer, Last updated |

- **IDs:** a Visit ID starts with `V` and a Call ID with `Z`. They link a question to its call and its visit.
- **One visit** is one time the page was opened, so one visit has several rows.
- **Times** in Visits are when the sheet saved the step, usually a few seconds after it happened. "Seconds since opening" is more accurate.
- **Not saved:** email addresses or anything else typed into the prototype. "Contact" stays empty, because Zane doesn't ask for it.
- **Questions are saved in words.** The script asks for names, numbers and emails to be removed, but check now and then.

## Use the dashboard

1. **Folders** are the four examples. Click one to see only its numbers.
2. **Cards** are the metrics: Opened, Picked, Finished, Next step, Calls and Questions.
3. **Click a card** to see the chart, the breakdown and the records behind it.
4. **Click a record** to see the whole visit, call or question in the side panel.

Visits, Calls and Questions also have their own pages, with search by ID and a CSV download. **Visits > Every step** shows the sheet's rows one by one. The dashboard refreshes every 2 minutes.

## The public dashboard

https://iamsoundar26.github.io/dashboard/ shows real numbers to anyone with the link. The script cleans them first:

- **Shown:** visits, steps, times, examples, next steps, calls, question topics and whether Zane answered.
- **Never sent:** contacts, the sheet's link, the team code and the Gemini key.
- **IDs are scrambled,** so they don't match the ones in the sheet.
- **Questions and answers are hidden** unless you turn them on.

Change this in **Project Settings > Script properties**. No new deploy is needed.

| Property | Value | What it does |
|---|---|---|
| `PUBLIC_QUESTIONS` | `on` | Shows the full questions and answers to everyone. Delete it before real customers use the prototype. |
| `PUBLIC_DASHBOARD` | `off` | Stops sharing real numbers. The page shows made-up ones instead. |

The page itself is `zane-live/dashboard.html` with the script's `/exec` link in it and no team code.

**Two deployments are in use.** The prototype uses the first `/exec` link and the public dashboard uses a newer one. Don't archive either.

## How times are shown

- 60 seconds or more shows as minutes, and an hour or more as hours. The sheet and the CSV keep seconds.
- **Last step at** is the last thing a visitor did. Closing the tab is shown apart, as **Tab closed after**, because a tab can stay open for hours without being used.
- If a visit has no "Opened the page" row, the dashboard works the opening time out and says "About".

## Everyday jobs

| To do this | Do this |
|---|---|
| Change what Zane says | Edit the **Answers** tab. The next call uses it. If an answer is blank, Zane says the team will be asked. |
| Find what Zane couldn't answer | Dashboard > **Questions** > **Not answered** |
| Clear test data | Close any open prototype tabs. Then, in Apps Script, run **resetData**. It empties Visits, Calls and Questions, and keeps Answers. |
| Switch off live voice for visitors | Add the script property `PUBLIC_VOICE` with the value `off` |
| Change the Gemini key | Replace it in Script properties, then delete the old key in AI Studio |
| Update the script | Paste the new `Code.gs`, run **setup**, then **Deploy > Manage deployments > pencil > New version**. Saving alone doesn't update the link. |

## If something doesn't work

| You see | Try this |
|---|---|
| The dashboard says "Not connected" | `talk-config.js` is missing or empty on this computer |
| "Your sheet's script needs an update" | The new code was saved but not deployed. Deploy a **New version**. |
| "The team code doesn't match" | The code in `talk-config.js` must be the same as `TEAM_CODE` |
| No rows from the live page | Open the `/exec` link. If it doesn't show `"version":5`, deploy again. |
| Visitors hear a recorded call | The daily limit is used up, voice is off, or they are in Europe |
| Times look hours apart | In the sheet, set **File > Settings > Time zone** to India |

## Limits and safety

- **Free Gemini plan:** 20 calls a day in all, at most 15 from the live page. Public calls last up to 3 minutes, team calls up to 5.
- **Google may review what people say** on the free plan. The call screen tells visitors this. Move to the paid plan before real customers use it.
- **Visitors in the EU, UK and Switzerland** get the recorded call, because the free plan can't be used for them.
- **Never commit** the Gemini key, the team code or `talk-config.js`.
- **Don't publish the dashboard with the team code.** Anyone could then read the sheet. The public one doesn't need it.

## Run it on a computer

Keep the two folders side by side, because the dashboard uses files from the prototype. In this folder, run:

```
python3 -m http.server 8000
```

Then open http://127.0.0.1:8000/ and choose the prototype or the sample dashboard.

## Still open

- Fill in these answers: price and trial, where data is stored, cloud Tally, setup time, support hours.
- Confirm that "Setup only reads your Tally. Nothing goes in without your OK." is true of the real product.
- The prototype still has some placeholders, such as response time and phone number.
- Not built: answering questions from the dashboard, the exact time of each step, and a private sign-in for the dashboard.
