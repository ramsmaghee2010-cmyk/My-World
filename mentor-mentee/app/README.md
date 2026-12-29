# MentorTrack sample app

Sample code for the [MentorTrack plan](../plan.md). Not yet run on Google Apps Script or with real students.

| File | Part |
|---|---|
| `Index.html` | Front-end: mentor board and student update form |
| `Code.gs` | Back-end: Google Sheet storage, status rules, reminder and digest emails |

## Preview
Open `Index.html` in a browser for the board with sample data. Add `#student` to the address for the form.

## Set up
1. Create a private Google Sheet, then open Extensions > Apps Script. Set the project time zone.
2. Paste `Code.gs`. Add an HTML file named `Index` and paste `Index.html`.
3. Run `setup`. Add codes and emails to the `Students` tab, then run `makeTokens`.
4. Deploy as a web app: execute as yourself, access by anyone with the link.
5. Mentor link: web app URL + `?m=` + `MENTOR_KEY` from Project Settings > Script properties.
6. Student link: web app URL + `?k=` + that student's token.

## Safety
- Anyone holding a link can use it. Share each link with its owner only.
- Get HOD approval before entering real student data.
- Never commit real names, emails, tokens or keys.
