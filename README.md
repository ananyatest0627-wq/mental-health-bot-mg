# Mental Health Assistant - Updated Category-Based Edition
## मानसिक स्वास्थ्य सहायक - अपडेटेड कैटेगरी आधारित संस्करण

A bilingual mental health support chatbot built with **HTML, CSS, and vanilla JavaScript**.

This update keeps the existing app behavior intact — including **auto-scroll during chat, breathing and grounding exercises, mini games, bilingual flow, score logic, and supportive result flow** — while adding:

- an **emergency help dropdown** available on the **language screen, user type screen, and chat header** with important **official India support helpline numbers**
- a **user type selection step after language selection**
- **4 separate category question banks** with **30 hard-coded questions each**
- **randomized question selection inside each chosen category only**
- updated README and project structure

---

## ✅ What was preserved

The following parts were intentionally kept working as before:

- language selection flow
- chat-style interaction
- auto-scroll behavior
- score out of 10 flow
- breathing exercise
- grounding exercise
- gratitude prompt
- simple reset activity
- bubble focus game
- affirmation jar game
- English and Hindi support

No existing feature was removed.

---

## 🆕 New features added

### 1. User type selection after language choice
After selecting **English** or **Hindi**, the app now shows a second step where the user chooses one of these groups:

- **Student / विद्यार्थी**
- **Working professional / कामकाजी व्यक्ति**
- **Senior citizen / वरिष्ठ नागरिक**
- **General public / सामान्य लोग**
  - suitable for homemakers, farmers, workers, shopkeepers, and other community members

This keeps the experience simple for presentation while making the questions more relevant.

### 2. Category-specific question banks
Each category now has:

- **30 hard-coded questions**
- questions written in **English and Hindi**
- topics such as:
  - emotions
  - stress management
  - routine
  - sleep
  - support systems
  - confidence
  - digital wellbeing
  - school/work/life balance

Questions do **not mix across categories**.

Example:
- if a user selects **Student**, only student questions are used
- if another user also selects **Student**, the app still asks a different random set because the pool contains 30 student questions

### 3. Randomized assessment within each category
The app still keeps the same short assessment feel.

- it selects **5 random questions per session**
- the 5 are picked **only from the chosen category bank**
- this preserves the existing chat rhythm and score display

### 4. Emergency help dropdown across onboarding and chat
A minimal dropdown menu is now available on the language selection screen, the user type selection screen, and the chat header.

It includes important official/public India helplines such as:

- **Tele-MANAS – 14416**
- **KIRAN – 1800-599-0019**
- **NIMHANS Helpline – 080-46110007**
- **112 Emergency**
- **1098 Childline**
- **181 Women Helpline**
- **14567 Elder Helpline**
- **1800-180-5522 Anti-Ragging Helpline**

The same official support list is also used when the app shows resources.

---

## 🧠 Question design notes

The new question banks were written to stay appropriate for a school project presentation:

- no 18+ questions
- no explicit adult content
- supportive, counsellor-style wording
- simple language for easy understanding
- category-focused emotional wellbeing questions rather than diagnosis

---

## 📁 Updated file structure

```text
mental-health-assistant/
├── index.html         # Main structure + language screen + category screen + emergency dropdown in all key screens
├── styles.css         # Existing styling + category screen + shared emergency dropdown + mobile overlap fixes
├── question-data.js   # 4 category banks, 30 questions each, bilingual hard-coded questions
├── script.js          # Original app logic + updated onboarding, category selection, randomized category flow
└── README.md          # Updated project documentation
```

---

## 🚀 How it works now

1. Open `index.html`
2. Select **English** or **Hindi**
3. Select the **user type**
4. The chatbot starts normally
5. The app picks **5 random questions** from the chosen category’s **30-question set**
6. The user gets the same supportive score flow and optional calming activities
7. Emergency helplines remain available before the chat starts and during the chat

---

## 🛠 Technical implementation summary

### Frontend
- Pure **HTML + CSS + JavaScript**
- No framework used
- No backend required

### Logic update
- Added separate onboarding step for category choice
- Added `question-data.js` as a dedicated bilingual question bank file
- Reused existing score logic and activity flow
- Preserved randomization while restricting questions to the selected category only

### UI update
- Same dropdown is reused on the language screen, category screen, and chat header without changing the rest of the app structure
- Category screen uses the same visual style so the app still feels consistent
- Mobile layout was adjusted so helpline text no longer overlaps the contact numbers in the dropdown

---

## 🛡 Important note

This project is a **supportive wellbeing tool** and not a medical diagnosis system.
If a user is in immediate danger or needs urgent help, use the official helpline numbers shown in the app.

---

## 🎯 Summary of this update

This version keeps the original app experience intact while adding the requested improvements:

- official India emergency mental health support dropdown on onboarding and chat screens
- category selection after language selection
- 30-question hard-coded bank for each category
- category-only randomization
- no unnecessary changes to exercises, games, auto-scroll, or language support
