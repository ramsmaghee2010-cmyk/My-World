# MentorTrack: AI-Assisted Mentor–Mentee Project Monitoring System

Team Quillfire, AI&DS. Items marked **(Assumed)** are proposals to confirm.

## Grill summary
Question round was stopped early. Please check the **Assumed** rows.

| # | Question | Answer | Source |
|---|---|---|---|
| 1 | Problem | Collect details, track progress, stop phoning | Given |
| 2 | Users | Mentors and mentees | Given |
| 3 | Pilot group | 5 students, next batch | Assumed |
| 4 | Build order | Collect, track, message | Assumed |
| 5 | Cost limit | Nothing beyond Claude subscription | Given |
| 6 | Data | Real student data, HOD approves | Data given, approver assumed |
| 7 | Team roles | See section 2 | Given |
| 8 | Timeline | 5 weeks | Assumed |
| 9 | Success | Review all mentees in 10 minutes | Assumed |
| 10 | Biggest risk | Students not updating | Assumed |

## 1. Problem
Mentors have 20 or more students each (yours: about 30). Collecting project details, checking status by phone and reporting each student to the placement department takes too long.

## 2. Users and team
- Users: mentors and mentees. The placement department receives the report.
- Team Leader, Business Analyst
- Developer
- UI/UX Designer
- Reviewer

## 3. Version 1 scope
All three needs are included, built in this order **(Assumed)**:
1. **Collect:** one record per student and project.
2. **Track:** green, amber or red status on a mentor dashboard.
3. **Message:** email reminders and a mentor digest, instead of phone calls.

Also: a placement report drafted with Claude and checked by the mentor.
Not in version 1: phone push alerts, many mentors, HOD dashboard.

## 4. Limits
- No spend beyond the existing Claude subscription.
- Real student data only.

## 5. Design
| Part | Tool |
|---|---|
| Mobile screens | Google Apps Script web app, opened in the phone browser |
| Data | Private Google Sheet |
| Reminders and digest | Gmail through Apps Script |
| Placement report | Claude, pasted in manually once a week |

The dashboard reads the Sheet, so a new update shows when the mentor opens or refreshes it.

## 6. Daily flow (times Assumed)
1. Student sends a 1-minute update: work done, blocker, proof link.
2. The Sheet sets the status colour.
3. 6 pm: students without an update get an email reminder.
4. 8 pm: mentor gets one digest naming who to call.

## 7. Status rules (Assumed)
Check in this order.

| Colour | Rule |
|---|---|
| Red | Blocker reported, or no update for 4 days or more |
| Amber | Last update 2 to 3 days old, or proof missing |
| Green | Updated today or yesterday, with proof and no blocker |

## 8. Build steps (5 weeks, Assumed)
| Week | Work | Owner | Done when |
|---|---|---|---|
| 1 | Screens and Sheet columns | UI/UX Designer, Developer | Team approves them |
| 2 | Student form and personal links | Developer | A test update reaches the Sheet |
| 3 | Status rules, reminders, digest | Developer | Test cases show the right colour |
| 4 | Report prompt and review | Business Analyst, Reviewer | Mentor approves a draft |
| 5 | Pilot | All | Feedback and review time recorded |

## 9. Pilot and success
- Pilot: 5 students from the next project batch **(Assumed)**. Current mentees have finished their projects.
- Success: mentor reviews all mentees in 10 minutes **(Assumed)**. In the 5-student pilot, time the review and estimate for 30.

## 10. Data and privacy
- Get HOD approval before collecting data **(Assumed approver)**.
- Tell students what is collected and why.
- Keep the Sheet private.
- Use codes (S01, S02) instead of names and register numbers before pasting into Claude, and remove names from update text.
- Turn off model training in Claude's privacy settings.

## 11. Risks
| Risk | Action |
|---|---|
| Students do not update (biggest, Assumed) | Reminder, then mentor call |
| False or empty updates | Ask for proof; spot check |
| Someone uses another student's link | Issue a new link |
| Gmail daily limit (about 100 recipients) | Enough for one mentor; review before adding more |

## 12. Open questions
- Which batch joins the pilot, and when does it start?
- Daily or weekly updates? Weekly needs new status rules.
- Does the college allow Google Sheets for student data?
