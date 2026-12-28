# Turn on live calls with Zane

Voice uses the free Gemini plan: 20 calls a day in total, at most 15 from the public GitHub page. Google may review what is said on the free plan.

**Switch voice off on the public page:** Script properties > add `PUBLIC_VOICE` = `off`. Visitors then get the recorded call.

1. **Make the sheet private.** In the sheet: Share > General access > Restricted. It will hold what people asked.
2. **Add the script.** In the sheet: Extensions > Apps Script. Delete what is there, paste all of `Code.gs`, then Save.
3. **Add the two secrets.** Project Settings (gear) > Script properties:
   - `GEMINI_API_KEY`: your key from https://aistudio.google.com/apikey
   - `TEAM_CODE`: any long password you make up
4. **Make the tabs.** Back in the editor, choose `setup` at the top and press Run. Google asks for permission; allow it. The sheet now has Dashboard, Questions, Calls, Visits and Answers.
5. **Publish the script.** Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Deploy, then copy the web app link (it ends in `/exec`).
6. **Connect the prototype.** Open `v13-phone-player/talk-config.js` and fill in the link and the same team code. This file stays on this computer and is never sent to GitHub.
7. Refresh http://127.0.0.1:8030/v13-phone-player/ and tap **Talk to Zane**.

**Visits** fills in while someone uses the prototype: one row per step, a few seconds later. It holds no names, numbers or emails.

**Changing what Zane says:** edit the Answers tab. The next call uses it. Leave an answer blank and Zane says the team will reply.

**After changing `Code.gs`:** run `setup` again, then Deploy > Manage deployments > Edit > New version. The link stays the same.

## The dashboard
Open http://127.0.0.1:8030/zane-live/dashboard.html on this computer. It reads the sheet with the link and team code in `talk-config.js`, and refreshes every 2 minutes. Add `?sample` to the link to see made-up data.
