// ========================================
// MENTAL HEALTH ASSISTANT WITH MOOD UPLIFT
// Enhanced with WHO Guidelines, Bilingual Support & Sound Effects
// ========================================

// Audio Context for sound effects
let audioContext = null;
let selectedLanguage = null;

// Initialize Audio Context (user interaction required)
function initAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
}

// Play soft beep sound
function playSoftBeep(frequency = 440, duration = 0.15) {
    try {
        const ctx = initAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
        
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
        console.log('Audio not available:', e);
    }
}

// Play timer beep (double beep)
function playTimerBeep() {
    playSoftBeep(520, 0.12);
    setTimeout(() => playSoftBeep(520, 0.12), 150);
}

// Play countdown beep
function playCountBeep(count) {
    const frequency = count <= 3 ? 600 : 480;
    playSoftBeep(frequency, 0.15);
}

// Play completion chime
function playCompletionChime() {
    playSoftBeep(523, 0.15); // C
    setTimeout(() => playSoftBeep(659, 0.15), 120); // E
    setTimeout(() => playSoftBeep(784, 0.2), 240); // G
}

function playBubblePopSound(frequency = 700) {
    try {
        const ctx = initAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.18, ctx.currentTime + 0.12);
        oscillator.type = 'triangle';

        gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.18);
    } catch (e) {
        console.log('Bubble sound not available:', e);
    }
}

function playWrongBubbleSound() {
    try {
        const ctx = initAudioContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(280, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.16);

        gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.18);
    } catch (e) {
        console.log('Wrong bubble sound not available:', e);
    }
}

function playChitPickSound() {
    playSoftBeep(540, 0.08);
    setTimeout(() => playSoftBeep(680, 0.1), 90);
}

function playAffirmationSparkle() {
    playSoftBeep(660, 0.1);
    setTimeout(() => playSoftBeep(784, 0.12), 100);
    setTimeout(() => playSoftBeep(880, 0.14), 210);
}

// Language Selection
function selectLanguage(lang) {
    selectedLanguage = lang;
    initAudioContext();
    playSoftBeep(520, 0.15);
    
    document.getElementById('languageScreen').style.display = 'none';
    document.getElementById('mainContainer').style.display = 'flex';
    
    // Update header text
    const translations = getTranslations();
    document.getElementById('headerTitle').textContent = translations.headerTitle;
    document.getElementById('headerSubtitle').textContent = translations.headerSubtitle;
    
    setTimeout(() => {
        startApp();
    }, 500);
}

// Translation Object
function getTranslations() {
    const translations = {
        en: {
            headerTitle: "Mental Health Assistant [Manosakha]",
            headerSubtitle: "Answer a few questions to assess your mental wellbeing",
            greeting1: "Hi there! I'm here to check in with you. This will take just a few minutes.",
            greeting2: "Remember, I'm not a therapist, just a supportive tool. Your answers are private.",
            analyzing: "Thank you for sharing. Let me process your responses...",
            scoreLabel: "Your Wellbeing Score",
            outOf: "out of 10",
            positive: "It sounds like you're doing well overall, and that's a really good sign.",
            positiveAdvice: "Even on better days, a small reset can feel nice and help you stay grounded.",
            positiveQuestion: "If you want, you can still try a quick exercise or a light game just to relax a bit.",
            neutral: "It sounds like you're managing, but things might feel a bit challenging right now.",
            neutralQuestion: "That's completely normal. Would you like some quick techniques that might help you feel a bit better?",
            lowMood: "Based on your responses, it seems like today might be a bit heavy.",
            lowMoodQuestion: "This isn't a diagnosis, but would you like to try a quick mood-uplifting activity? It might help you feel a little lighter.",
            yesTry: "Yes, let's try something",
            noThanks: "No thanks, I'm okay",
            upliftMenu: "Great! Pick anything that feels gentle and helpful right now:",
            breathing: "🫁 Breathing exercise (1 min)",
            grounding: "🌍 Grounding technique (2 min)",
            gratitude: "✨ Quick gratitude prompt",
            reset: "💧 Simple reset (stretch/water)",
            miniGame: "🎈 Bubble focus game (30 sec)",
            affirmationGame: "🫙 Pick-a-chit jar",
            breathingIntro1: "Let's do this together. Find a comfortable position.",
            breathingIntro2: "Close your eyes if you'd like, or keep them on the screen.",
            breathingIntro3: "We'll do 4 breathing cycles together. Listen for the gentle beeps.",
            breathingComplete: "Wonderful. You did it. Take a moment to notice how you feel.",
            groundingIntro: "This is called the 5-4-3-2-1 technique. It helps you reconnect with the present moment.",
            groundingPrompts: [
                "Name 5 things you can SEE around you right now.",
                "Name 4 things you can FEEL (texture, temperature, your clothes, the chair...).",
                "Name 3 things you can HEAR right now.",
                "Name 2 things you can SMELL (or like the smell of).",
                "Name 1 thing you can TASTE (or recently tasted)."
            ],
            groundingComplete: "Well done. That's grounding. You're here, in this moment.",
            gratitudeIntro: "Let's try something small but powerful.",
            gratitudePrompt: "Can you name ONE small thing that didn't go wrong today?",
            gratitudeResponse: "That's good. Sometimes noticing what's okay helps more than we think.",
            resetSteps: [
                "Let's do a quick physical reset.",
                "Stand up if you can (or just sit up straighter).",
                "Roll your shoulders back 3 times.",
                "Stretch your arms above your head.",
                "Take a deep breath in and out.",
                "Take a sip of water if you have any nearby.",
                "Done. Small resets matter."
            ],
            followUp: "How are you feeling now?",
            better: "A bit better",
            same: "About the same",
            notHelping: "Not really helping",
            betterResponse: "That's great to hear. Take care of yourself.",
            sameResponse: "That's okay too. These things take time. Would you like to try something else?",
            notHelpingResponse: "I understand. It's okay if this doesn't feel right for you right now.",
            showOther: "Yes, show me other options",
            done: "No, I'm done for now",
            afterBetterQuestion: "If you'd like, you can do another calming exercise or play a quick game again.",
            afterSameQuestion: "We can try another gentle exercise or a quick game again.",
            afterNotHelpingQuestion: "Sometimes a different activity helps more. Would you like to try an exercise again or play a game again?",
            tryExerciseAgain: "Do an exercise again",
            playGameAgain: "Play a game again",
            exerciseMenuPrompt: "Choose an exercise that feels most helpful right now:",
            gameMenuPrompt: "Choose a game for a light reset:",
            disclaimer: "Just so you know: these activities are meant to support your mood in the moment. They're not a substitute for professional care.\n\nIf low mood continues, please consider talking to a qualified healthcare professional.",
            gotIt: "Got it, thanks",
            showResources: "Show me resources",
            resources: "Here are some resources that might help:",
            finalQuestion: "Is there anything else I can help with?",
            restart: "Restart assessment",
            goodbye: "I'm done, thank you",
            goodbyeMessage: "Take care of yourself. You matter. 💚",
            breathIn: "Breathe In",
            breathOut: "Breathe Out",
            hold: "Hold",
            ready: "Ready",
            complete: "Complete",
            questionOf: "Question",
            of: "of",
            send: "Send",
            miniGameTitle: "Bubble Focus Garden",
            gameIntro1: "Let's take a playful pause. A tiny game can gently shift your focus for a moment.",
            gameIntro2: "The target stays the same for the whole round, and only one matching target bubble appears at a time. Wrong bubbles show -1 immediately while you play.",
            gameStart: "Start mini game",
            gamePlaying: "Playing...",
            gameTapToStart: "Tap start and pop only the bubble that matches the fixed target.",
            gameScore: "Score",
            gameTime: "Time",
            gameTarget: "Target",
            gameBest: "Best",
            gameFinished: "Time's up!",
            gameMatches: "Matches",
            gameFinalScore: "Final score",
            gameCorrect: "Correct bubble! +2",
            gameWrong: "Wrong bubble! -1",
            gameReplay: "Play again",
            gameContinue: "Continue",
            gameResultHigh: "Lovely job — that was playful, focused, and energizing.",
            gameResultMedium: "Nice work. Even a short playful break can help release a little tension.",
            gameResultLow: "That was a gentle little reset. Small moments of play still count.",
            affirmationTitle: "Affirmation Jar",
            affirmationIntro1: "Let's slow down with something simple and kind.",
            affirmationIntro2: "Pick one chit from the jar and it will reveal a positive affirmation for you.",
            affirmationPickHint: "Choose any one chit.",
            affirmationRevealTitle: "Your affirmation",
            affirmationDrawAnother: "Pick another chit",
            affirmationContinue: "Continue",
            affirmationAfter: "I hope that gave you a gentle little lift.",
            affirmationChit: "Chit",
            typePlaceholder: "Type your response here..."
        },
        hi: {
            headerTitle: "मानसिक स्वास्थ्य सहायक [मनोसखा]",
            headerSubtitle: "अपनी मानसिक भलाई का आकलन करने के लिए कुछ प्रश्नों के उत्तर दें",
            greeting1: "नमस्ते! मैं यहां आपसे बात करने के लिए हूं। इसमें कुछ ही मिनट लगेंगे।",
            greeting2: "याद रखें, मैं थेरेपिस्ट नहीं हूं, बस एक सहायक उपकरण हूं। आपके उत्तर निजी हैं।",
            analyzing: "साझा करने के लिए धन्यवाद। मैं आपकी प्रतिक्रियाओं को समझ रहा हूं...",
            scoreLabel: "आपका स्वास्थ्य स्कोर",
            outOf: "में से 10",
            positive: "ऐसा लगता है कि आप अभी ठीक कर रहे हैं, और यह एक अच्छी बात है।",
            positiveAdvice: "अच्छे दिनों में भी एक छोटा-सा विराम आपको और स्थिर महसूस करा सकता है।",
            positiveQuestion: "अगर आप चाहें, तो सिर्फ रिलैक्स करने के लिए एक छोटा अभ्यास या हल्का गेम भी आज़मा सकते हैं।",
            neutral: "ऐसा लगता है कि आप संभाल रहे हैं, लेकिन चीजें थोड़ी चुनौतीपूर्ण लग सकती हैं।",
            neutralQuestion: "यह बिल्कुल सामान्य है। क्या आप कुछ त्वरित तकनीकें आज़माना चाहेंगे जो आपको बेहतर महसूस करने में मदद कर सकती हैं?",
            lowMood: "आपकी प्रतिक्रियाओं के आधार पर, ऐसा लगता है कि आज का दिन थोड़ा भारी है।",
            lowMoodQuestion: "यह निदान नहीं है, लेकिन क्या आप एक त्वरित मूड बेहतर करने वाली गतिविधि आज़माना चाहेंगे? इससे आपको थोड़ा हल्का महसूस करने में मदद मिल सकती है।",
            yesTry: "हां, कुछ करके देखते हैं",
            noThanks: "नहीं, धन्यवाद, मैं ठीक हूं",
            upliftMenu: "बहुत बढ़िया! जो अभी आपके लिए सहज और सहायक लगे, वह चुनें:",
            breathing: "🫁 श्वास व्यायाम (1 मिनट)",
            grounding: "🌍 ग्राउंडिंग तकनीक (2 मिनट)",
            gratitude: "✨ त्वरित आभार अभ्यास",
            reset: "💧 सरल रीसेट (स्ट्रेच/पानी)",
            miniGame: "🎈 बबल फोकस गेम (30 सेकंड)",
            affirmationGame: "🫙 पर्ची जार",
            breathingIntro1: "चलिए एक साथ करते हैं। एक आरामदायक स्थिति में बैठें।",
            breathingIntro2: "यदि आप चाहें तो अपनी आंखें बंद करें, या स्क्रीन पर रखें।",
            breathingIntro3: "हम एक साथ 4 श्वास चक्र करेंगे। धीमी बीप सुनें।",
            breathingComplete: "शानदार। आपने कर दिया। एक पल के लिए ध्यान दें कि आप कैसा महसूस कर रहे हैं।",
            groundingIntro: "इसे 5-4-3-2-1 तकनीक कहा जाता है। यह आपको वर्तमान क्षण से फिर से जुड़ने में मदद करता है।",
            groundingPrompts: [
                "अभी अपने आसपास 5 चीजें बताएं जो आप देख सकते हैं।",
                "4 चीजें बताएं जो आप महसूस कर सकते हैं (बनावट, तापमान, आपके कपड़े, कुर्सी...)।",
                "अभी 3 चीजें बताएं जो आप सुन सकते हैं।",
                "2 चीजें बताएं जिनकी खुशबू आप ले सकते हैं (या जिसकी खुशबू आपको पसंद है)।",
                "1 चीज बताएं जो आप चख सकते हैं (या हाल ही में चखी है)।"
            ],
            groundingComplete: "बहुत अच्छा। यही ग्राउंडिंग है। आप यहां हैं, इस क्षण में।",
            gratitudeIntro: "चलिए कुछ छोटा लेकिन शक्तिशाली करते हैं।",
            gratitudePrompt: "क्या आप एक छोटी सी चीज बता सकते हैं जो आज गलत नहीं हुई?",
            gratitudeResponse: "यह अच्छा है। कभी-कभी जो ठीक है उस पर ध्यान देना हमारी सोच से ज्यादा मदद करता है।",
            resetSteps: [
                "चलिए एक त्वरित शारीरिक रीसेट करते हैं।",
                "यदि आप कर सकते हैं तो खड़े हो जाएं (या बस सीधे बैठें)।",
                "अपने कंधों को 3 बार पीछे घुमाएं।",
                "अपनी बाहों को अपने सिर के ऊपर फैलाएं।",
                "गहरी सांस अंदर और बाहर लें।",
                "यदि पास में पानी है तो एक घूंट लें।",
                "हो गया। छोटे रीसेट मायने रखते हैं।"
            ],
            followUp: "अब आप कैसा महसूस कर रहे हैं?",
            better: "थोड़ा बेहतर",
            same: "लगभग वैसा ही",
            notHelping: "वास्तव में मदद नहीं कर रहा",
            betterResponse: "यह सुनना बहुत अच्छा है। अपना ख्याल रखें।",
            sameResponse: "यह भी ठीक है। इन चीजों में समय लगता है। क्या आप कुछ और आज़माना चाहेंगे?",
            notHelpingResponse: "मैं समझता हूं। अगर यह अभी आपके लिए सही नहीं लगता तो यह ठीक है।",
            showOther: "हां, मुझे अन्य विकल्प दिखाएं",
            done: "नहीं, मैं अभी के लिए कर चुका हूं",
            afterBetterQuestion: "अगर आप चाहें, तो आप एक और शांत करने वाला अभ्यास कर सकते हैं या फिर से कोई छोटा गेम खेल सकते हैं।",
            afterSameQuestion: "हम एक और हल्का अभ्यास आज़मा सकते हैं या फिर से कोई छोटा गेम खेल सकते हैं।",
            afterNotHelpingQuestion: "कभी-कभी अलग गतिविधि ज़्यादा मदद करती है। क्या आप फिर से कोई अभ्यास करना चाहेंगे या कोई गेम खेलना चाहेंगे?",
            tryExerciseAgain: "फिर से अभ्यास करें",
            playGameAgain: "फिर से गेम खेलें",
            exerciseMenuPrompt: "अभी जो अभ्यास सबसे सहायक लगे, वह चुनें:",
            gameMenuPrompt: "हल्के रीसेट के लिए एक गेम चुनें:",
            disclaimer: "बस बता दूं: ये गतिविधियां क्षण में आपके मूड को सपोर्ट करने के लिए हैं। ये पेशेवर देखभाल का विकल्प नहीं हैं।\n\nयदि कम मूड जारी रहता है, तो कृपया किसी योग्य स्वास्थ्य पेशेवर से बात करने पर विचार करें।",
            gotIt: "समझ गया, धन्यवाद",
            showResources: "मुझे संसाधन दिखाएं",
            resources: "यहां कुछ संसाधन हैं जो मदद कर सकते हैं:",
            finalQuestion: "क्या कुछ और है जिसमें मैं मदद कर सकता हूं?",
            restart: "मूल्यांकन फिर से शुरू करें",
            goodbye: "बस, धन्यवाद",
            goodbyeMessage: "अपना ख्याल रखें। आप महत्वपूर्ण हैं। 💚",
            breathIn: "सांस अंदर",
            breathOut: "सांस बाहर",
            hold: "रुकें",
            ready: "तैयार",
            complete: "पूर्ण",
            questionOf: "प्रश्न",
            of: "में से",
            send: "भेजें",
            miniGameTitle: "बबल फोकस गार्डन",
            gameIntro1: "चलिए थोड़ा हल्का-फुल्का विराम लेते हैं। एक छोटा गेम आपका ध्यान धीरे से बदल सकता है।",
            gameIntro2: "पूरा राउंड एक ही लक्ष्य पर रहेगा, और एक समय में केवल एक सही लक्ष्य बबल दिखाई देगा। गलत बबल पर खेलते समय तुरंत -1 दिखेगा।",
            gameStart: "मिनी गेम शुरू करें",
            gamePlaying: "चल रहा है...",
            gameTapToStart: "स्टार्ट दबाएं और केवल वही बबल पॉप करें जो पूरे राउंड के स्थिर लक्ष्य से मेल खाता हो।",
            gameScore: "स्कोर",
            gameTime: "समय",
            gameTarget: "लक्ष्य",
            gameBest: "सर्वश्रेष्ठ",
            gameFinished: "समय पूरा हुआ!",
            gameMatches: "सही मैच",
            gameFinalScore: "अंतिम स्कोर",
            gameCorrect: "सही बबल! +2",
            gameWrong: "गलत बबल! -1",
            gameReplay: "फिर से खेलें",
            gameContinue: "आगे बढ़ें",
            gameResultHigh: "बहुत बढ़िया — यह मज़ेदार, केंद्रित और ताज़गी देने वाला था।",
            gameResultMedium: "अच्छा किया। थोड़ा सा खेल भी तनाव को थोड़ा कम कर सकता है।",
            gameResultLow: "यह एक नरम-सा छोटा रीसेट था। खेल के छोटे पल भी मायने रखते हैं।",
            affirmationTitle: "अफर्मेशन जार",
            affirmationIntro1: "चलिए कुछ सरल और दयालु चीज़ के साथ थोड़ा ठहरते हैं।",
            affirmationIntro2: "जार में से एक पर्ची चुनें, और वह आपके लिए एक सकारात्मक संदेश दिखाएगी।",
            affirmationPickHint: "कोई भी एक पर्ची चुनें।",
            affirmationRevealTitle: "आपके लिए संदेश",
            affirmationDrawAnother: "एक और पर्ची चुनें",
            affirmationContinue: "आगे बढ़ें",
            affirmationAfter: "उम्मीद है इससे आपको थोड़ा हल्का महसूस हुआ होगा।",
            affirmationChit: "पर्ची",
            typePlaceholder: "अपना जवाब यहां लिखें..."
        }
    };

    return translations[selectedLanguage];
}


// 25 WHO-Based Mental Health Questions (Bilingual)
const allQuestions = [
    {
        en: "How have you been feeling overall this week?",
        hi: "इस सप्ताह आप समग्र रूप से कैसा महसूस कर रहे हैं?",
        options: {
            en: [
                { text: "Pretty good, no major complaints", score: 2 },
                { text: "Up and down, but managing", score: 1 },
                { text: "Not great, struggling a bit", score: 0 }
            ],
            hi: [
                { text: "बहुत अच्छा, कोई बड़ी शिकायत नहीं", score: 2 },
                { text: "कभी अच्छा कभी बुरा, लेकिन संभाल रहा हूं", score: 1 },
                { text: "बहुत अच्छा नहीं, थोड़ा संघर्ष कर रहा हूं", score: 0 }
            ]
        }
    },
    {
        en: "How's your energy level been?",
        hi: "आपकी ऊर्जा का स्तर कैसा रहा है?",
        options: {
            en: [
                { text: "Good, I feel motivated", score: 2 },
                { text: "Low at times, but okay", score: 1 },
                { text: "Very low, hard to get going", score: 0 }
            ],
            hi: [
                { text: "अच्छा, मैं प्रेरित महसूस करता हूं", score: 2 },
                { text: "कभी-कभी कम, लेकिन ठीक है", score: 1 },
                { text: "बहुत कम, शुरू करना मुश्किल है", score: 0 }
            ]
        }
    },
    {
        en: "Have you felt overwhelmed recently?",
        hi: "क्या आपने हाल ही में अभिभूत महसूस किया है?",
        options: {
            en: [
                { text: "Not really", score: 2 },
                { text: "Sometimes", score: 1 },
                { text: "Yes, frequently", score: 0 }
            ],
            hi: [
                { text: "वास्तव में नहीं", score: 2 },
                { text: "कभी-कभी", score: 1 },
                { text: "हां, अक्सर", score: 0 }
            ]
        }
    },
    {
        en: "How's your sleep been?",
        hi: "आपकी नींद कैसी रही है?",
        options: {
            en: [
                { text: "Sleeping fine", score: 2 },
                { text: "Some trouble, but manageable", score: 1 },
                { text: "Really struggling with sleep", score: 0 }
            ],
            hi: [
                { text: "अच्छी नींद आ रही है", score: 2 },
                { text: "कुछ परेशानी, लेकिन संभाल रहा हूं", score: 1 },
                { text: "नींद के साथ वास्तव में संघर्ष कर रहा हूं", score: 0 }
            ]
        }
    },
    {
        en: "Do you feel like you have support when you need it?",
        hi: "क्या आपको लगता है कि जरूरत पड़ने पर आपको सहायता मिलती है?",
        options: {
            en: [
                { text: "Yes, I have people I can talk to", score: 2 },
                { text: "Sometimes, not always", score: 1 },
                { text: "Not really, I feel alone", score: 0 }
            ],
            hi: [
                { text: "हां, मेरे पास बात करने वाले लोग हैं", score: 2 },
                { text: "कभी-कभी, हमेशा नहीं", score: 1 },
                { text: "वास्तव में नहीं, मैं अकेला महसूस करता हूं", score: 0 }
            ]
        }
    },
    {
        en: "How often do you feel sad or down?",
        hi: "आप कितनी बार उदास या निराश महसूस करते हैं?",
        options: {
            en: [
                { text: "Rarely or never", score: 2 },
                { text: "Occasionally", score: 1 },
                { text: "Most of the time", score: 0 }
            ],
            hi: [
                { text: "शायद ही कभी या कभी नहीं", score: 2 },
                { text: "कभी-कभार", score: 1 },
                { text: "ज्यादातर समय", score: 0 }
            ]
        }
    },
    {
        en: "Are you able to concentrate on daily tasks?",
        hi: "क्या आप दैनिक कार्यों पर ध्यान केंद्रित कर पाते हैं?",
        options: {
            en: [
                { text: "Yes, no problem", score: 2 },
                { text: "Sometimes it's difficult", score: 1 },
                { text: "Very difficult to focus", score: 0 }
            ],
            hi: [
                { text: "हां, कोई समस्या नहीं", score: 2 },
                { text: "कभी-कभी मुश्किल होता है", score: 1 },
                { text: "ध्यान केंद्रित करना बहुत मुश्किल है", score: 0 }
            ]
        }
    },
    {
        en: "How do you feel about your future?",
        hi: "आप अपने भविष्य के बारे में कैसा महसूस करते हैं?",
        options: {
            en: [
                { text: "Hopeful and optimistic", score: 2 },
                { text: "Uncertain, but okay", score: 1 },
                { text: "Worried or hopeless", score: 0 }
            ],
            hi: [
                { text: "आशावान और सकारात्मक", score: 2 },
                { text: "अनिश्चित, लेकिन ठीक है", score: 1 },
                { text: "चिंतित या निराश", score: 0 }
            ]
        }
    },
    {
        en: "Do you feel anxious or worried often?",
        hi: "क्या आप अक्सर चिंतित या परेशान महसूस करते हैं?",
        options: {
            en: [
                { text: "Not really", score: 2 },
                { text: "Sometimes", score: 1 },
                { text: "Yes, very often", score: 0 }
            ],
            hi: [
                { text: "वास्तव में नहीं", score: 2 },
                { text: "कभी-कभी", score: 1 },
                { text: "हां, बहुत बार", score: 0 }
            ]
        }
    },
    {
        en: "Are you able to enjoy activities you usually like?",
        hi: "क्या आप उन गतिविधियों का आनंद ले पाते हैं जो आपको आमतौर पर पसंद हैं?",
        options: {
            en: [
                { text: "Yes, as usual", score: 2 },
                { text: "Less than before", score: 1 },
                { text: "Not at all", score: 0 }
            ],
            hi: [
                { text: "हां, हमेशा की तरह", score: 2 },
                { text: "पहले से कम", score: 1 },
                { text: "बिल्कुल नहीं", score: 0 }
            ]
        }
    },
    {
        en: "How comfortable do you feel in social situations?",
        hi: "सामाजिक परिस्थितियों में आप कितना सहज महसूस करते हैं?",
        options: {
            en: [
                { text: "Quite comfortable", score: 2 },
                { text: "A bit uncomfortable at times", score: 1 },
                { text: "Very uncomfortable", score: 0 }
            ],
            hi: [
                { text: "काफी सहज", score: 2 },
                { text: "कभी-कभी थोड़ा असहज", score: 1 },
                { text: "बहुत असहज", score: 0 }
            ]
        }
    },
    {
        en: "Do you feel valued and appreciated?",
        hi: "क्या आप मूल्यवान और सराहा हुआ महसूस करते हैं?",
        options: {
            en: [
                { text: "Yes, most of the time", score: 2 },
                { text: "Sometimes", score: 1 },
                { text: "Rarely or never", score: 0 }
            ],
            hi: [
                { text: "हां, ज्यादातर समय", score: 2 },
                { text: "कभी-कभी", score: 1 },
                { text: "शायद ही कभी या कभी नहीं", score: 0 }
            ]
        }
    },
    {
        en: "How well are you managing stress?",
        hi: "आप तनाव को कितनी अच्छी तरह से प्रबंधित कर रहे हैं?",
        options: {
            en: [
                { text: "Pretty well", score: 2 },
                { text: "It's challenging but manageable", score: 1 },
                { text: "I'm struggling to cope", score: 0 }
            ],
            hi: [
                { text: "बहुत अच्छी तरह से", score: 2 },
                { text: "चुनौतीपूर्ण है लेकिन संभाल रहा हूं", score: 1 },
                { text: "मैं सामना करने में संघर्ष कर रहा हूं", score: 0 }
            ]
        }
    },
    {
        en: "Do you have any physical symptoms like headaches or stomach issues?",
        hi: "क्या आपको सिरदर्द या पेट की समस्याओं जैसे कोई शारीरिक लक्षण हैं?",
        options: {
            en: [
                { text: "No, I feel fine physically", score: 2 },
                { text: "Occasionally", score: 1 },
                { text: "Yes, quite often", score: 0 }
            ],
            hi: [
                { text: "नहीं, मैं शारीरिक रूप से ठीक महसूस करता हूं", score: 2 },
                { text: "कभी-कभार", score: 1 },
                { text: "हां, काफी बार", score: 0 }
            ]
        }
    },
    {
        en: "How is your appetite?",
        hi: "आपकी भूख कैसी है?",
        options: {
            en: [
                { text: "Normal and healthy", score: 2 },
                { text: "Slightly changed", score: 1 },
                { text: "Much more or much less than usual", score: 0 }
            ],
            hi: [
                { text: "सामान्य और स्वस्थ", score: 2 },
                { text: "थोड़ा बदला हुआ", score: 1 },
                { text: "सामान्य से बहुत अधिक या बहुत कम", score: 0 }
            ]
        }
    },
    {
        en: "Do you feel like yourself lately?",
        hi: "क्या आप हाल ही में खुद जैसा महसूस कर रहे हैं?",
        options: {
            en: [
                { text: "Yes, mostly", score: 2 },
                { text: "Not entirely", score: 1 },
                { text: "Not at all", score: 0 }
            ],
            hi: [
                { text: "हां, ज्यादातर", score: 2 },
                { text: "पूरी तरह से नहीं", score: 1 },
                { text: "बिल्कुल नहीं", score: 0 }
            ]
        }
    },
    {
        en: "How often do you feel irritable or angry?",
        hi: "आप कितनी बार चिड़चिड़े या गुस्सैल महसूस करते हैं?",
        options: {
            en: [
                { text: "Rarely", score: 2 },
                { text: "Sometimes", score: 1 },
                { text: "Very often", score: 0 }
            ],
            hi: [
                { text: "शायद ही कभी", score: 2 },
                { text: "कभी-कभी", score: 1 },
                { text: "बहुत बार", score: 0 }
            ]
        }
    },
    {
        en: "Are you taking care of your basic needs (eating, hygiene, etc.)?",
        hi: "क्या आप अपनी बुनियादी जरूरतों (खाना, स्वच्छता आदि) का ध्यान रख रहे हैं?",
        options: {
            en: [
                { text: "Yes, consistently", score: 2 },
                { text: "Most of the time", score: 1 },
                { text: "It's been difficult", score: 0 }
            ],
            hi: [
                { text: "हां, लगातार", score: 2 },
                { text: "ज्यादातर समय", score: 1 },
                { text: "यह मुश्किल रहा है", score: 0 }
            ]
        }
    },
    {
        en: "Do you feel hopeful about things getting better?",
        hi: "क्या आपको लगता है कि चीजें बेहतर हो जाएंगी?",
        options: {
            en: [
                { text: "Yes, I'm hopeful", score: 2 },
                { text: "I'm not sure", score: 1 },
                { text: "No, I don't feel hopeful", score: 0 }
            ],
            hi: [
                { text: "हां, मुझे उम्मीद है", score: 2 },
                { text: "मुझे यकीन नहीं है", score: 1 },
                { text: "नहीं, मुझे उम्मीद नहीं है", score: 0 }
            ]
        }
    },
    {
        en: "How connected do you feel to others?",
        hi: "आप दूसरों से कितना जुड़ा हुआ महसूस करते हैं?",
        options: {
            en: [
                { text: "Very connected", score: 2 },
                { text: "Somewhat connected", score: 1 },
                { text: "Disconnected or isolated", score: 0 }
            ],
            hi: [
                { text: "बहुत जुड़ा हुआ", score: 2 },
                { text: "कुछ हद तक जुड़ा हुआ", score: 1 },
                { text: "अलग-थलग या अकेला", score: 0 }
            ]
        }
    },
    {
        en: "Are you experiencing any racing thoughts or inability to relax?",
        hi: "क्या आप तेजी से विचार या आराम न कर पाने का अनुभव कर रहे हैं?",
        options: {
            en: [
                { text: "No, I can relax fine", score: 2 },
                { text: "Occasionally", score: 1 },
                { text: "Yes, frequently", score: 0 }
            ],
            hi: [
                { text: "नहीं, मैं ठीक से आराम कर सकता हूं", score: 2 },
                { text: "कभी-कभार", score: 1 },
                { text: "हां, अक्सर", score: 0 }
            ]
        }
    },
    {
        en: "How do you feel about your accomplishments lately?",
        hi: "हाल ही में अपनी उपलब्धियों के बारे में आप कैसा महसूस करते हैं?",
        options: {
            en: [
                { text: "Satisfied and proud", score: 2 },
                { text: "Neutral", score: 1 },
                { text: "Disappointed or inadequate", score: 0 }
            ],
            hi: [
                { text: "संतुष्ट और गर्व", score: 2 },
                { text: "तटस्थ", score: 1 },
                { text: "निराश या अपर्याप्त", score: 0 }
            ]
        }
    },
    {
        en: "Do you have activities or hobbies that bring you joy?",
        hi: "क्या आपकी ऐसी गतिविधियां या शौक हैं जो आपको खुशी देते हैं?",
        options: {
            en: [
                { text: "Yes, and I engage in them regularly", score: 2 },
                { text: "Yes, but I don't do them much", score: 1 },
                { text: "No, I've lost interest", score: 0 }
            ],
            hi: [
                { text: "हां, और मैं उन्हें नियमित रूप से करता हूं", score: 2 },
                { text: "हां, लेकिन मैं उन्हें ज्यादा नहीं करता", score: 1 },
                { text: "नहीं, मैंने रुचि खो दी है", score: 0 }
            ]
        }
    },
    {
        en: "How would you rate your self-esteem right now?",
        hi: "अभी आप अपने आत्मसम्मान को कैसे आंकेंगे?",
        options: {
            en: [
                { text: "Good, I feel confident", score: 2 },
                { text: "Average", score: 1 },
                { text: "Low, I doubt myself often", score: 0 }
            ],
            hi: [
                { text: "अच्छा, मुझे आत्मविश्वास महसूस होता है", score: 2 },
                { text: "औसत", score: 1 },
                { text: "कम, मैं अक्सर खुद पर संदेह करता हूं", score: 0 }
            ]
        }
    },
    {
        en: "Do you find it easy or difficult to make decisions?",
        hi: "क्या आपको निर्णय लेना आसान या मुश्किल लगता है?",
        options: {
            en: [
                { text: "Easy, I can decide without much trouble", score: 2 },
                { text: "Sometimes difficult", score: 1 },
                { text: "Very difficult, I feel stuck", score: 0 }
            ],
            hi: [
                { text: "आसान, मैं बिना ज्यादा परेशानी के निर्णय ले सकता हूं", score: 2 },
                { text: "कभी-कभी मुश्किल", score: 1 },
                { text: "बहुत मुश्किल, मैं फंसा हुआ महसूस करता हूं", score: 0 }
            ]
        }
    }
];

// State management
let selectedQuestions = [];
let currentQuestionIndex = 0;
let totalScore = 0;
const maxScore = 10; // 5 questions × 2 max points

// DOM elements
let chatArea, optionsArea, inputArea, userInput, sendBtn, progressBar, progressText;
let activeBubbleGameCleanup = null;
let chatResizeTimeout = null;
let chatInteractionBindingsReady = false;

// Initialize when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    // Show language selection first
    document.getElementById('languageScreen').style.display = 'flex';
});

function startApp() {
    // Get DOM elements
    chatArea = document.getElementById('chatArea');
    optionsArea = document.getElementById('optionsArea');
    inputArea = document.getElementById('inputArea');
    userInput = document.getElementById('userInput');
    sendBtn = document.getElementById('sendBtn');
    progressBar = document.getElementById('progressBar');
    progressText = document.getElementById('progressText');
    
    // Update input placeholder
    const t = getTranslations();
    userInput.placeholder = t.typePlaceholder;
    sendBtn.textContent = t.send;

    if (!chatInteractionBindingsReady) {
        window.addEventListener('resize', () => {
            clearTimeout(chatResizeTimeout);
            chatResizeTimeout = setTimeout(() => scrollChatToBottom('auto'), 120);
        });

        userInput.addEventListener('focus', () => {
            setTimeout(() => scrollChatToBottom('auto'), 150);
        });

        chatInteractionBindingsReady = true;
    }
    
    // Select 5 random questions
    selectedQuestions = getRandomQuestions(5);
    
    setTimeout(() => {
        displayMessage(t.greeting1, "bot");
        setTimeout(() => {
            displayMessage(t.greeting2, "bot");
            setTimeout(() => {
                startQuestionnaire();
            }, 2000);
        }, 2000);
    }, 500);
}

// Get random questions from the pool
function getRandomQuestions(count) {
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// ========================================
// QUESTIONNAIRE FLOW
// ========================================

function startQuestionnaire() {
    showQuestion(currentQuestionIndex);
}

function showQuestion(index) {
    const question = selectedQuestions[index];
    const t = getTranslations();
    
    // Update progress
    const progress = ((index + 1) / selectedQuestions.length) * 100;
    progressBar.style.width = progress + '%';
    progressText.textContent = `${t.questionOf} ${index + 1} ${t.of} ${selectedQuestions.length}`;
    
    // Display question in selected language
    setTimeout(() => {
        const questionText = selectedLanguage === 'en' ? question.en : question.hi;
        displayMessage(questionText, "bot");
        
        // Show options
        setTimeout(() => {
            const options = question.options[selectedLanguage];
            showOptions(options.map(opt => ({
                text: opt.text,
                action: () => handleAnswer(opt)
            })));
        }, 800);
    }, 500);
}

function handleAnswer(selectedOption) {
    initAudioContext();
    
    totalScore += selectedOption.score;
    displayMessage(selectedOption.text, "user");
    clearOptions();
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < selectedQuestions.length) {
        setTimeout(() => {
            showQuestion(currentQuestionIndex);
        }, 1000);
    } else {
        setTimeout(() => {
            analyzeMood();
        }, 1000);
    }
}

// ========================================
// MOOD ANALYSIS WITH SCORE DISPLAY
// ========================================

function analyzeMood() {
    const t = getTranslations();
    progressText.textContent = selectedLanguage === 'en' ? "Assessment complete" : "मूल्यांकन पूर्ण";
    
    displayMessage(t.analyzing, "bot");
    
    setTimeout(() => {
        // Display score
        displayScore();
        
        setTimeout(() => {
            const scorePercentage = (totalScore / maxScore) * 100;
            
            if (scorePercentage >= 70) {
                showPositiveMessage();
            } else if (scorePercentage >= 40) {
                showNeutralMessage();
            } else {
                showLowMoodSupport();
            }
        }, 2000);
    }, 2000);
}

function displayScore() {
    const t = getTranslations();
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const scoreDiv = document.createElement('div');
    scoreDiv.className = 'score-display';
    scoreDiv.innerHTML = `
        <div class="score-label">${t.scoreLabel}</div>
        <div class="score-number">${totalScore}/${maxScore}</div>
        <div class="score-interpretation">${getScoreInterpretation()}</div>
    `;
    
    contentDiv.appendChild(scoreDiv);
    messageDiv.appendChild(contentDiv);
    chatArea.appendChild(messageDiv);
    scrollChatToBottom();
    
    playCompletionChime();
}

function getScoreInterpretation() {
    const scorePercentage = (totalScore / maxScore) * 100;
    
    if (selectedLanguage === 'en') {
        if (scorePercentage >= 70) return "Doing Well 😊";
        if (scorePercentage >= 40) return "Managing 😐";
        return "Need Support 😔";
    } else {
        if (scorePercentage >= 70) return "अच्छा कर रहे हैं 😊";
        if (scorePercentage >= 40) return "संभाल रहे हैं 😐";
        return "सहायता चाहिए 😔";
    }
}

function showPositiveMessage() {
    const t = getTranslations();
    displayMessage(t.positive, "bot");

    setTimeout(() => {
        displayMessage(t.positiveAdvice, "bot");
        setTimeout(() => {
            displayMessage(t.positiveQuestion, "bot");
            setTimeout(() => {
                showOptions([
                    { text: t.yesTry, action: showUpliftMenu },
                    { text: t.noThanks, action: showFinalOptions }
                ]);
            }, 1200);
        }, 1800);
    }, 1800);
}

function showNeutralMessage() {
    const t = getTranslations();
    displayMessage(t.neutral, "bot");
    
    setTimeout(() => {
        displayMessage(t.neutralQuestion, "bot");
        
        setTimeout(() => {
            showOptions([
                { text: t.yesTry, action: showUpliftMenu },
                { text: t.noThanks, action: showDisclaimer }
            ]);
        }, 1500);
    }, 2000);
}

function showLowMoodSupport() {
    const t = getTranslations();
    displayMessage(t.lowMood, "bot");
    
    setTimeout(() => {
        displayMessage(t.lowMoodQuestion, "bot");
        
        setTimeout(() => {
            showOptions([
                { text: t.yesTry, action: showUpliftMenu },
                { text: t.noThanks, action: showDisclaimer }
            ]);
        }, 1500);
    }, 2000);
}

// ========================================
// MOOD UPLIFT ACTIVITIES MENU
// ========================================

function showUpliftMenu() {
    clearOptions();
    const t = getTranslations();

    displayMessage(t.upliftMenu, "bot");

    setTimeout(() => {
        showOptions([
            { text: t.breathing, action: breathingExercise },
            { text: t.grounding, action: groundingExercise },
            { text: t.gratitude, action: gratitudePrompt },
            { text: t.reset, action: physicalReset },
            { text: t.miniGame, action: bubblePopGame },
            { text: t.affirmationGame, action: affirmationJarGame }
        ]);
    }, 800);
}

function showExerciseMenu() {
    clearOptions();
    const t = getTranslations();

    displayMessage(t.exerciseMenuPrompt, "bot");

    setTimeout(() => {
        showOptions([
            { text: t.breathing, action: breathingExercise },
            { text: t.grounding, action: groundingExercise },
            { text: t.gratitude, action: gratitudePrompt },
            { text: t.reset, action: physicalReset }
        ]);
    }, 800);
}

function showGameMenu() {
    clearOptions();
    const t = getTranslations();

    displayMessage(t.gameMenuPrompt, "bot");

    setTimeout(() => {
        showOptions([
            { text: t.miniGame, action: bubblePopGame },
            { text: t.affirmationGame, action: affirmationJarGame }
        ]);
    }, 800);
}

// ========================================
// ACTIVITY 1: BREATHING EXERCISE
// ========================================

function breathingExercise() {
    clearOptions();
    const t = getTranslations();
    
    displayMessage(t.breathingIntro1, "bot");
    
    setTimeout(() => {
        displayMessage(t.breathingIntro2, "bot");
        
        setTimeout(() => {
            displayMessage(t.breathingIntro3, "bot");
            
            setTimeout(() => {
                startBreathingAnimation();
            }, 1500);
        }, 2000);
    }, 1500);
}

function startBreathingAnimation() {
    const t = getTranslations();
    const circleContainer = document.createElement('div');
    circleContainer.className = 'message activity';
    
    const circleContent = document.createElement('div');
    circleContent.className = 'message-content';
    
    const circleDiv = document.createElement('div');
    circleDiv.className = 'breathing-circle';
    circleDiv.innerHTML = `
        <div class="breath-label">${t.ready}</div>
        <div class="breath-count"></div>
    `;
    
    circleContent.appendChild(circleDiv);
    circleContainer.appendChild(circleContent);
    chatArea.appendChild(circleContainer);
    scrollChatToBottom();
    
    const label = circleDiv.querySelector('.breath-label');
    const count = circleDiv.querySelector('.breath-count');
    
    let cycleCount = 0;
    const totalCycles = 4;
    
    setTimeout(() => {
        playTimerBeep();
        runBreathCycle();
    }, 1000);
    
    function runBreathCycle() {
        if (cycleCount >= totalCycles) {
            circleDiv.className = 'breathing-circle hold';
            label.textContent = t.complete;
            count.textContent = '✓';
            playCompletionChime();
            
            setTimeout(() => {
                displayMessage(t.breathingComplete, "bot");
                setTimeout(() => {
                    showFollowUp();
                }, 2500);
            }, 1500);
            return;
        }
        
        cycleCount++;
        
        // INHALE
        label.textContent = t.breathIn;
        circleDiv.className = 'breathing-circle inhale';
        
        for (let i = 1; i <= 4; i++) {
            setTimeout(() => {
                count.textContent = i;
                playCountBeep(i);
            }, (i - 1) * 1000);
        }
        
        // HOLD
        setTimeout(() => {
            label.textContent = t.hold;
            count.textContent = '';
            circleDiv.className = 'breathing-circle hold';
        }, 4000);
        
        // EXHALE
        setTimeout(() => {
            label.textContent = t.breathOut;
            circleDiv.className = 'breathing-circle exhale';
            
            for (let i = 1; i <= 6; i++) {
                setTimeout(() => {
                    count.textContent = i;
                    playCountBeep(i);
                }, (i - 1) * 1000);
            }
        }, 4500);
        
        setTimeout(() => {
            runBreathCycle();
        }, 11000);
    }
}

// ========================================
// ACTIVITY 2: GROUNDING EXERCISE
// ========================================

function groundingExercise() {
    clearOptions();
    const t = getTranslations();
    
    displayMessage(t.groundingIntro, "bot");
    
    const prompts = t.groundingPrompts;
    let promptIndex = 0;
    
    function askNextPrompt() {
        if (promptIndex < prompts.length) {
            setTimeout(() => {
                displayMessage(prompts[promptIndex], "bot");
                playSoftBeep(440, 0.2);
                promptIndex++;
                
                setTimeout(() => {
                    enableUserInput(() => {
                        const userResponse = userInput.value.trim();
                        if (userResponse) {
                            displayMessage(userResponse, "user");
                            userInput.value = '';
                            playSoftBeep(520, 0.15);
                            
                            if (promptIndex < prompts.length) {
                                askNextPrompt();
                            } else {
                                disableUserInput();
                                setTimeout(() => {
                                    displayMessage(t.groundingComplete, "bot");
                                    playCompletionChime();
                                    setTimeout(() => {
                                        showFollowUp();
                                    }, 2000);
                                }, 1000);
                            }
                        }
                    });
                }, 800);
            }, 1000);
        }
    }
    
    askNextPrompt();
}

// ========================================
// ACTIVITY 3: GRATITUDE PROMPT
// ========================================

function gratitudePrompt() {
    clearOptions();
    const t = getTranslations();
    
    displayMessage(t.gratitudeIntro, "bot");
    
    setTimeout(() => {
        displayMessage(t.gratitudePrompt, "bot");
        playSoftBeep(440, 0.2);
        
        setTimeout(() => {
            enableUserInput(() => {
                const userResponse = userInput.value.trim();
                if (userResponse) {
                    displayMessage(userResponse, "user");
                    userInput.value = '';
                    disableUserInput();
                    playCompletionChime();
                    
                    setTimeout(() => {
                        displayMessage(t.gratitudeResponse, "bot");
                        setTimeout(() => {
                            showFollowUp();
                        }, 2000);
                    }, 1000);
                }
            });
        }, 1500);
    }, 1500);
}

// ========================================
// ACTIVITY 4: PHYSICAL RESET
// ========================================


function physicalReset() {
    clearOptions();
    const t = getTranslations();
    
    displayStepByStep(t.resetSteps, 3000, () => {
        playCompletionChime();
        setTimeout(() => {
            showFollowUp();
        }, 1000);
    }, true);
}

// ========================================
// ACTIVITY 5: MINI GAMES
// ========================================

function bubblePopGame() {
    clearOptions();
    disableUserInput();
    const t = getTranslations();

    displayMessage(t.gameIntro1, "bot");

    setTimeout(() => {
        renderBubbleGameCard();
    }, 900);
}

function renderBubbleGameCard() {
    cleanupBubbleGame();
    const t = getTranslations();
    const uid = `bubble-${Date.now()}`;

    const card = document.createElement('div');
    card.className = 'mini-game-card';
    card.innerHTML = `
        <div class="mini-game-heading">
            <div class="mini-game-emoji">🎈</div>
            <div>
                <div class="mini-game-title">${t.miniGameTitle}</div>
                <div class="mini-game-subtitle">${t.gameIntro2}</div>
            </div>
        </div>
        <div class="mini-game-stats mini-game-stats-grid">
            <div class="mini-game-pill">
                <span>${t.gameScore}</span>
                <strong id="${uid}-score">0</strong>
            </div>
            <div class="mini-game-pill">
                <span>${t.gameTime}</span>
                <strong id="${uid}-time">30</strong>
            </div>
            <div class="mini-game-pill">
                <span>${t.gameBest}</span>
                <strong id="${uid}-best">0</strong>
            </div>
        </div>
        <div class="mini-game-target-card">
            <span class="target-label">${t.gameTarget}</span>
            <div class="target-icon-wrap">
                <span class="target-icon" id="${uid}-target">🎯</span>
            </div>
            <span class="target-helper" id="${uid}-status">${t.gameTapToStart}</span>
        </div>
        <div class="bubble-playfield" id="${uid}-field">
            <div class="bubble-hint" id="${uid}-hint">${t.gameTapToStart}</div>
        </div>
        <div class="game-action-row">
            <button class="game-start-btn" id="${uid}-start">${t.gameStart}</button>
            <button class="game-secondary-btn" id="${uid}-continue" style="display:none;">${t.gameContinue}</button>
        </div>
        <div class="game-result" id="${uid}-result" style="display:none;"></div>
    `;

    appendMessageElement(card, 'activity');

    const gameRefs = {
        field: document.getElementById(`${uid}-field`),
        scoreEl: document.getElementById(`${uid}-score`),
        timeEl: document.getElementById(`${uid}-time`),
        bestEl: document.getElementById(`${uid}-best`),
        resultEl: document.getElementById(`${uid}-result`),
        startBtn: document.getElementById(`${uid}-start`),
        continueBtn: document.getElementById(`${uid}-continue`),
        hint: document.getElementById(`${uid}-hint`),
        targetEl: document.getElementById(`${uid}-target`),
        statusEl: document.getElementById(`${uid}-status`),
        bestScore: 0,
        lastFeedback: t.gameResultLow,
        completed: false
    };

    gameRefs.startBtn.addEventListener('click', () => startBubbleRound(gameRefs));
    gameRefs.continueBtn.addEventListener('click', () => {
        if (!gameRefs.completed) return;
        gameRefs.startBtn.disabled = true;
        gameRefs.continueBtn.disabled = true;
        displayMessage(gameRefs.lastFeedback, 'bot');
        setTimeout(() => {
            showFollowUp();
        }, 1700);
    });
}

function createFieldScoreToast(field, bubble, text, mode = 'negative') {
    const toast = document.createElement('div');
    const bubbleRect = bubble.getBoundingClientRect();
    const fieldRect = field.getBoundingClientRect();
    toast.className = `field-score-toast ${mode}`;
    toast.textContent = text;
    toast.style.left = `${bubbleRect.left - fieldRect.left + bubbleRect.width / 2}px`;
    toast.style.top = `${bubbleRect.top - fieldRect.top + bubbleRect.height / 2}px`;
    field.appendChild(toast);
    setTimeout(() => toast.remove(), 650);
}

function startBubbleRound(gameRefs) {
    initAudioContext();
    cleanupBubbleGame();

    const t = getTranslations();
    const { field, scoreEl, timeEl, resultEl, startBtn, hint, continueBtn, targetEl, statusEl, bestEl } = gameRefs;
    const duration = 30;
    const bubbleIcons = ['💚', '⭐', '🌼', '🍀', '🫧', '🌿'];
    const bubbleColors = [
        'rgba(151, 211, 176, 0.88)',
        'rgba(188, 226, 199, 0.9)',
        'rgba(224, 244, 229, 0.95)',
        'rgba(170, 216, 184, 0.88)',
        'rgba(204, 234, 212, 0.92)',
        'rgba(132, 196, 153, 0.85)'
    ];

    let score = 0;
    let hits = 0;
    let remaining = duration;
    const targetIcon = bubbleIcons[Math.floor(Math.random() * bubbleIcons.length)];

    if (hint) hint.remove();
    field.innerHTML = '';
    scoreEl.textContent = '0';
    timeEl.textContent = String(duration);
    resultEl.style.display = 'none';
    resultEl.innerHTML = '';
    continueBtn.style.display = 'none';
    continueBtn.disabled = false;
    startBtn.disabled = true;
    startBtn.textContent = t.gamePlaying;
    gameRefs.completed = false;

    function updateBest() {
        bestEl.textContent = String(gameRefs.bestScore || 0);
    }

    function updateTarget() {
        targetEl.textContent = targetIcon;
    }

    function updateScoreboard() {
        scoreEl.textContent = String(score);
        timeEl.textContent = String(Math.max(remaining, 0));
    }

    function flashStatus(message, mode = 'neutral') {
        statusEl.textContent = message;
        statusEl.classList.remove('positive', 'negative');
        if (mode === 'positive' || mode === 'negative') {
            statusEl.classList.add(mode);
        }
    }

    function targetVisibleOnField() {
        return Array.from(field.querySelectorAll('.bubble')).some((bubble) => !bubble.classList.contains('pop') && bubble.dataset.icon === targetIcon);
    }

    function pickIcon() {
        if (!targetVisibleOnField() && Math.random() < 0.34) {
            return targetIcon;
        }
        const otherIcons = bubbleIcons.filter((icon) => icon !== targetIcon);
        return otherIcons[Math.floor(Math.random() * otherIcons.length)];
    }

    function getBubbleColor() {
        return bubbleColors[Math.floor(Math.random() * bubbleColors.length)];
    }

    function createBubble() {
        if (!field.isConnected) return;
        if (field.querySelectorAll('.bubble').length > 12) return;

        const bubble = document.createElement('button');
        bubble.type = 'button';
        bubble.className = 'bubble';

        const icon = pickIcon();
        const size = 52 + Math.random() * 50;
        const drift = -42 + Math.random() * 84;
        const left = 3 + Math.random() * 86;
        const durationSeconds = 5.6 + Math.random() * 3.1;

        bubble.dataset.icon = icon;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${left}%`;
        bubble.style.setProperty('--bubble-color', getBubbleColor());
        bubble.style.setProperty('--float-duration', `${durationSeconds}s`);
        bubble.style.setProperty('--drift', `${drift}px`);
        bubble.innerHTML = `<span>${icon}</span>`;

        bubble.addEventListener('click', () => {
            if (bubble.classList.contains('pop')) return;
            const isCorrect = bubble.dataset.icon === targetIcon;
            bubble.classList.add('pop');
            bubble.classList.add(isCorrect ? 'correct-pop' : 'wrong-pop');

            if (isCorrect) {
                hits += 1;
                score += 2;
                updateScoreboard();
                flashStatus(t.gameCorrect, 'positive');
                playBubblePopSound(720 + Math.random() * 160);
            } else {
                score = Math.max(0, score - 1);
                updateScoreboard();
                flashStatus(t.gameWrong, 'negative');
                createFieldScoreToast(field, bubble, '-1', 'negative');
                playWrongBubbleSound();
            }

            setTimeout(() => bubble.remove(), 180);
        });

        bubble.addEventListener('animationend', () => bubble.remove());
        field.appendChild(bubble);
    }

    function getFeedback() {
        if (score >= 20 || hits >= 12) return t.gameResultHigh;
        if (score >= 9 || hits >= 6) return t.gameResultMedium;
        return t.gameResultLow;
    }

    function finishGame() {
        cleanupBubbleGame();
        remaining = 0;
        updateScoreboard();
        field.querySelectorAll('.bubble').forEach((bubble) => {
            bubble.classList.add('bubble-fade');
            setTimeout(() => bubble.remove(), 250);
        });

        const feedback = getFeedback();
        gameRefs.lastFeedback = feedback;
        gameRefs.bestScore = Math.max(gameRefs.bestScore || 0, score);
        gameRefs.completed = true;
        updateBest();
        flashStatus(feedback, 'positive');
        playCompletionChime();

        resultEl.style.display = 'block';
        resultEl.innerHTML = `
            <div class="game-result-title">${t.gameFinished}</div>
            <div class="game-result-score">${t.gameFinalScore}: ${score}</div>
            <div class="game-result-breakdown">
                <span>${t.gameMatches}: <strong>${hits}</strong></span>
            </div>
            <p>${feedback}</p>
        `;

        startBtn.disabled = false;
        startBtn.textContent = t.gameReplay;
        continueBtn.style.display = 'inline-flex';
        scrollChatToBottom();
    }

    updateTarget();
    updateBest();
    updateScoreboard();
    flashStatus(t.gameTapToStart);
    playTimerBeep();

    for (let i = 0; i < 6; i++) {
        setTimeout(createBubble, i * 170);
    }

    const spawnInterval = setInterval(createBubble, 520);
    const timerInterval = setInterval(() => {
        remaining -= 1;
        updateScoreboard();

        if (remaining > 0 && remaining <= 5) {
            playSoftBeep(420 + remaining * 22, 0.08);
        }

        if (remaining <= 0) {
            finishGame();
        }
    }, 1000);

    activeBubbleGameCleanup = () => {
        clearInterval(spawnInterval);
        clearInterval(timerInterval);
        activeBubbleGameCleanup = null;
    };
}

function cleanupBubbleGame() {
    if (typeof activeBubbleGameCleanup === 'function') {
        activeBubbleGameCleanup();
    }
}

function getAffirmationDeck() {
    if (selectedLanguage === 'hi') {
        return [
            'मैं जैसा हूं, वैसा भी सम्मान के योग्य हूं।',
            'छोटे कदम भी प्रगति होते हैं।',
            'आज आराम करना भी ठीक है।',
            'मैं धीरे-धीरे और मजबूती से संभल सकता हूं।',
            'मेरी भावनाएं महत्वपूर्ण हैं।',
            'मैं अपने लिए दयालु होना सीख रहा हूं।',
            'मैंने पहले भी कठिन दिन पार किए हैं।',
            'एक शांत पल भी मायने रखता है।',
            'मुझे हर चीज़ अभी तुरंत ठीक करने की ज़रूरत नहीं है।',
            'मैं देखभाल, समर्थन और उम्मीद के योग्य हूं।'
        ];
    }

    return [
        'I am worthy of care exactly as I am today.',
        'Small steps still count as progress.',
        'Rest is productive when I need it.',
        'I can move gently and still move forward.',
        'My feelings deserve kindness, not judgment.',
        'I am learning to speak to myself with care.',
        'I have made it through hard days before.',
        'One calm moment can still help me reset.',
        'I do not need to fix everything at once.',
        'I deserve support, softness, and hope.'
    ];
}

function shuffleArray(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function affirmationJarGame() {
    clearOptions();
    disableUserInput();
    const t = getTranslations();

    displayMessage(t.affirmationIntro1, 'bot');
    setTimeout(() => {
        renderAffirmationJarCard();
    }, 900);
}

function renderAffirmationJarCard() {
    const t = getTranslations();
    const uid = `affirm-${Date.now()}`;
    const card = document.createElement('div');
    card.className = 'mini-game-card affirmation-card';
    card.innerHTML = `
        <div class="mini-game-heading">
            <div class="mini-game-emoji">🫙</div>
            <div>
                <div class="mini-game-title">${t.affirmationTitle}</div>
                <div class="mini-game-subtitle">${t.affirmationIntro2}</div>
            </div>
        </div>
        <div class="affirmation-jar" id="${uid}-jar"></div>
        <div class="affirmation-note" id="${uid}-note">${t.affirmationPickHint}</div>
        <div class="affirmation-result" id="${uid}-result">
            <div class="affirmation-result-title">${t.affirmationRevealTitle}</div>
            <p>${t.affirmationPickHint}</p>
        </div>
        <div class="game-action-row">
            <button class="game-secondary-btn" id="${uid}-again" style="display:none;">${t.affirmationDrawAnother}</button>
            <button class="game-start-btn" id="${uid}-continue" style="display:none;">${t.affirmationContinue}</button>
        </div>
    `;

    appendMessageElement(card, 'activity');

    const jar = document.getElementById(`${uid}-jar`);
    const note = document.getElementById(`${uid}-note`);
    const result = document.getElementById(`${uid}-result`);
    const againBtn = document.getElementById(`${uid}-again`);
    const continueBtn = document.getElementById(`${uid}-continue`);
    let deck = shuffleArray(getAffirmationDeck());
    let index = 0;

    function refillDeckIfNeeded() {
        if (index >= deck.length) {
            deck = shuffleArray(getAffirmationDeck());
            index = 0;
        }
    }

    function buildChits() {
        jar.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            const chit = document.createElement('button');
            chit.type = 'button';
            chit.className = 'affirmation-chit';
            chit.innerHTML = `<span>🍃</span><strong>${t.affirmationChit} ${i + 1}</strong>`;
            chit.addEventListener('click', () => {
                if (chit.disabled) return;
                Array.from(jar.querySelectorAll('.affirmation-chit')).forEach((btn) => btn.disabled = true);
                chit.classList.add('picked');
                refillDeckIfNeeded();
                const affirmation = deck[index++];
                note.textContent = t.affirmationPickHint;
                result.classList.add('show');
                result.innerHTML = `
                    <div class="affirmation-result-title">${t.affirmationRevealTitle}</div>
                    <p>${affirmation}</p>
                `;
                playChitPickSound();
                setTimeout(playAffirmationSparkle, 120);
                againBtn.style.display = 'inline-flex';
                continueBtn.style.display = 'inline-flex';
                scrollChatToBottom();
            });
            jar.appendChild(chit);
        }
    }

    againBtn.addEventListener('click', () => {
        buildChits();
        result.classList.remove('show');
        result.innerHTML = `
            <div class="affirmation-result-title">${t.affirmationRevealTitle}</div>
            <p>${t.affirmationPickHint}</p>
        `;
        note.textContent = t.affirmationPickHint;
        playSoftBeep(520, 0.12);
        scrollChatToBottom('auto');
    });

    continueBtn.addEventListener('click', () => {
        againBtn.disabled = true;
        continueBtn.disabled = true;
        displayMessage(t.affirmationAfter, 'bot');
        setTimeout(() => {
            showFollowUp();
        }, 1400);
    });

    buildChits();
}


// ========================================
// FOLLOW-UP AFTER ACTIVITY
// ========================================

function showPostActivityChoices(promptMessage) {
    const t = getTranslations();
    displayMessage(promptMessage, "bot");

    setTimeout(() => {
        showOptions([
            { text: t.tryExerciseAgain, action: showExerciseMenu },
            { text: t.playGameAgain, action: showGameMenu },
            { text: t.done, action: showDisclaimer }
        ]);
    }, 1200);
}

function showFollowUp() {
    const t = getTranslations();
    displayMessage(t.followUp, "bot");
    
    setTimeout(() => {
        showOptions([
            { 
                text: t.better, 
                action: () => {
                    clearOptions();
                    displayMessage(t.better, "user");
                    playCompletionChime();
                    setTimeout(() => {
                        displayMessage(t.betterResponse, "bot");
                        setTimeout(() => {
                            showPostActivityChoices(t.afterBetterQuestion);
                        }, 1500);
                    }, 800);
                }
            },
            { 
                text: t.same, 
                action: () => {
                    clearOptions();
                    displayMessage(t.same, "user");
                    setTimeout(() => {
                        displayMessage(t.sameResponse, "bot");
                        setTimeout(() => {
                            showPostActivityChoices(t.afterSameQuestion);
                        }, 1500);
                    }, 800);
                }
            },
            { 
                text: t.notHelping, 
                action: () => {
                    clearOptions();
                    displayMessage(t.notHelping, "user");
                    setTimeout(() => {
                        displayMessage(t.notHelpingResponse, "bot");
                        setTimeout(() => {
                            showPostActivityChoices(t.afterNotHelpingQuestion);
                        }, 1500);
                    }, 800);
                }
            }
        ]);
    }, 1000);
}

// ========================================
// DISCLAIMER & RESOURCES
// ========================================

function showDisclaimer() {
    clearOptions();
    const t = getTranslations();
    
    displayMessage(t.disclaimer, "disclaimer");
    
    setTimeout(() => {
        showOptions([
            { text: t.gotIt, action: showFinalOptions },
            { text: t.showResources, action: offerResources }
        ]);
    }, 2000);
}

function offerResources() {
    clearOptions();
    const t = getTranslations();
    
    displayMessage(t.resources, "bot");
    
    setTimeout(() => {
        let resourcesHtml;
        
        if (selectedLanguage === 'en') {
            resourcesHtml = `
                <div class="resource-list">
                    <div class="resource-item">
                        <strong>Crisis Text Line</strong>
                        <div class="link">Text HOME to 741741</div>
                        <div class="description">24/7 support via text</div>
                    </div>
                    <div class="resource-item">
                        <strong>NAMI Helpline</strong>
                        <div class="link">1-800-950-NAMI (6264)</div>
                        <div class="description">Mental health information and support</div>
                    </div>
                    <div class="resource-item">
                        <strong>988 Suicide & Crisis Lifeline</strong>
                        <div class="link">Call or text 988</div>
                        <div class="description">24/7 crisis support</div>
                    </div>
                </div>
            `;
        } else {
            resourcesHtml = `
                <div class="resource-list">
                    <div class="resource-item">
                        <strong>वंदित्वा हेल्पलाइन</strong>
                        <div class="link">1800-233-3330</div>
                        <div class="description">मानसिक स्वास्थ्य सहायता</div>
                    </div>
                    <div class="resource-item">
                        <strong>iCall हेल्पलाइन</strong>
                        <div class="link">9152987821</div>
                        <div class="description">भावनात्मक समर्थन परामर्श</div>
                    </div>
                    <div class="resource-item">
                        <strong>NIMHANS हेल्पलाइन</strong>
                        <div class="link">080-46110007</div>
                        <div class="description">24/7 मानसिक स्वास्थ्य सेवा</div>
                    </div>
                </div>
            `;
        }
        
        displayMessage(resourcesHtml, "bot", true);
        
        setTimeout(() => {
            showFinalOptions();
        }, 2000);
    }, 1000);
}

function showFinalOptions() {
    clearOptions();
    const t = getTranslations();
    
    displayMessage(t.finalQuestion, "bot");
    
    setTimeout(() => {
        showOptions([
            { 
                text: t.restart, 
                action: () => {
                    cleanupBubbleGame();
                    location.reload();
                }
            },
            { 
                text: t.goodbye, 
                action: () => {
                    clearOptions();
                    displayMessage(t.goodbye, "user");
                    playCompletionChime();
                    setTimeout(() => {
                        displayMessage(t.goodbyeMessage, "bot");
                    }, 800);
                }
            }
        ]);
    }, 1000);
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function scrollChatToBottom(behavior = 'smooth') {
    if (!chatArea) return;

    const performScroll = () => {
        const lastMessage = chatArea.lastElementChild;
        if (lastMessage && typeof lastMessage.scrollIntoView === 'function') {
            chatArea.scrollTop = chatArea.scrollHeight;
            lastMessage.scrollIntoView({ behavior, block: 'end' });
        } else {
            chatArea.scrollTop = chatArea.scrollHeight;
        }
    };

    requestAnimationFrame(() => {
        performScroll();
        setTimeout(performScroll, 80);
        setTimeout(performScroll, 180);
    });
}

function displayMessage(text, type = "bot", isHtml = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    if (isHtml) {
        contentDiv.innerHTML = text;
    } else {
        contentDiv.textContent = text;
    }

    messageDiv.appendChild(contentDiv);
    chatArea.appendChild(messageDiv);
    scrollChatToBottom();
}

function appendMessageElement(element, type = 'activity') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.appendChild(element);

    messageDiv.appendChild(contentDiv);
    chatArea.appendChild(messageDiv);
    scrollChatToBottom();

    return contentDiv;
}

function showOptions(optionsArray) {
    clearOptions();

    optionsArray.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option.text;
        btn.onclick = option.action;
        optionsArea.appendChild(btn);
    });

    scrollChatToBottom('auto');
}

function clearOptions() {
    optionsArea.innerHTML = '';
}

function enableUserInput(callback) {
    inputArea.style.display = 'flex';
    userInput.focus();

    sendBtn.onclick = callback;
    userInput.onkeypress = (e) => {
        if (e.key === 'Enter') {
            callback();
        }
    };

    scrollChatToBottom('auto');
}

function disableUserInput() {
    inputArea.style.display = 'none';
    userInput.value = '';
    scrollChatToBottom('auto');
}

function displayStepByStep(steps, delay, callback, withBeeps = false) {
    let index = 0;

    function showNext() {
        if (index < steps.length) {
            displayMessage(steps[index], "activity");
            if (withBeeps) {
                playSoftBeep(480, 0.15);
            }
            index++;
            setTimeout(showNext, delay);
        } else {
            if (callback) callback();
        }
    }

    showNext();
}

// ========================================
// CATEGORY-BASED QUESTION FLOW + INDIA HELPLINES
// ========================================

const QUESTIONS_PER_SESSION = 5;
let selectedUserCategory = null;

const categoryCopy = {
    en: {
        title: 'Choose the type of user',
        subtitle: 'This keeps the same app experience, but picks a question bank that fits the user better.',
        back: '← Back to language',
        student: {
            name: 'Student',
            note: 'School life, exams, friendships, digital wellbeing'
        },
        workingProfessional: {
            name: 'Working professional',
            note: 'Workload, balance, screen fatigue, boundaries'
        },
        seniorCitizen: {
            name: 'Senior citizen',
            note: 'Routine, connection, health worries, calm support'
        },
        general: {
            name: 'General public',
            note: 'Homemakers, farmers, workers, shopkeepers and other community members'
        },
        intro: {
            student: 'You selected the student question set. I will ask from areas like school pressure, emotions, routine, relationships, and digital wellbeing.',
            workingProfessional: 'You selected the working professional question set. I will ask from areas like workload, balance, stress, rest, and digital wellbeing.',
            seniorCitizen: 'You selected the senior citizen question set. I will ask from areas like routine, connection, comfort, support, and emotional wellbeing.',
            general: 'You selected the general public question set. I will ask from areas like responsibilities, emotions, stress, support, and digital wellbeing.'
        },
        emergencyMenu: 'Emergency Help',
        emergencyTitle: 'Official India support helplines',
        emergencyNote: 'If someone is in immediate danger, call 112 right away. These numbers are shown for quick support access.',
        emergencyMeta: 'Official / public support line'
    },
    hi: {
        title: 'उपयोगकर्ता का प्रकार चुनें',
        subtitle: 'ऐप का बाकी अनुभव वही रहेगा, लेकिन प्रश्न उसी समूह के अनुसार चुने जाएंगे।',
        back: '← भाषा पर वापस जाएँ',
        student: {
            name: 'विद्यार्थी',
            note: 'स्कूल, परीक्षा, दोस्ती, डिजिटल वेलबीइंग'
        },
        workingProfessional: {
            name: 'कामकाजी व्यक्ति',
            note: 'काम का दबाव, संतुलन, स्क्रीन थकान, सीमाएँ'
        },
        seniorCitizen: {
            name: 'वरिष्ठ नागरिक',
            note: 'दिनचर्या, जुड़ाव, स्वास्थ्य की चिंता, शांत सहारा'
        },
        general: {
            name: 'सामान्य लोग',
            note: 'गृहिणी, किसान, मज़दूर, दुकानदार और अन्य लोग'
        },
        intro: {
            student: 'आपने विद्यार्थी प्रश्न सेट चुना है। अब मैं स्कूल दबाव, भावनाएँ, दिनचर्या, रिश्ते और डिजिटल वेलबीइंग से जुड़े प्रश्न पूछूँगा/पूछूँगी।',
            workingProfessional: 'आपने कामकाजी व्यक्ति प्रश्न सेट चुना है। अब मैं काम का बोझ, संतुलन, तनाव, आराम और डिजिटल वेलबीइंग से जुड़े प्रश्न पूछूँगा/पूछूँगी।',
            seniorCitizen: 'आपने वरिष्ठ नागरिक प्रश्न सेट चुना है। अब मैं दिनचर्या, जुड़ाव, आराम, सहायता और भावनात्मक स्वास्थ्य से जुड़े प्रश्न पूछूँगा/पूछूँगी।',
            general: 'आपने सामान्य लोगों का प्रश्न सेट चुना है। अब मैं जिम्मेदारियाँ, भावनाएँ, तनाव, सहयोग और डिजिटल वेलबीइंग से जुड़े प्रश्न पूछूँगा/पूछूँगी।'
        },
        emergencyMenu: 'आपात सहायता',
        emergencyTitle: 'भारत की आधिकारिक सहायता हेल्पलाइन',
        emergencyNote: 'अगर कोई तुरंत खतरे में हो तो तुरंत 112 पर कॉल करें। ये नंबर तुरंत सहायता पाने के लिए दिए गए हैं।',
        emergencyMeta: 'आधिकारिक / सार्वजनिक सहायता लाइन'
    }
};

const officialIndiaHelplines = [
    {
        name: { en: 'Tele-MANAS', hi: 'टेली-मानस' },
        number: '14416',
        tel: '14416',
        description: {
            en: '24×7 national tele-mental health support',
            hi: '24×7 राष्ट्रीय टेली-मानसिक स्वास्थ्य सहायता'
        }
    },
    {
        name: { en: 'KIRAN Mental Health Helpline', hi: 'किरण मानसिक स्वास्थ्य हेल्पलाइन' },
        number: '1800-599-0019',
        tel: '18005990019',
        description: {
            en: 'Mental health support and rehabilitation assistance',
            hi: 'मानसिक स्वास्थ्य सहायता और पुनर्वास सहयोग'
        }
    },
    {
        name: { en: 'NIMHANS Helpline', hi: 'निम्हांस हेल्पलाइन' },
        number: '080-46110007',
        tel: '08046110007',
        description: {
            en: 'Counselling, guidance, and mental health support',
            hi: 'परामर्श, मार्गदर्शन और मानसिक स्वास्थ्य सहायता'
        }
    },
    {
        name: { en: 'National Emergency Number', hi: 'राष्ट्रीय आपातकालीन नंबर' },
        number: '112',
        tel: '112',
        description: {
            en: 'Immediate emergency support',
            hi: 'तत्काल आपातकालीन सहायता'
        }
    },
    {
        name: { en: 'Childline', hi: 'चाइल्डलाइन' },
        number: '1098',
        tel: '1098',
        description: {
            en: '24×7 child support helpline',
            hi: '24×7 बच्चों के लिए सहायता हेल्पलाइन'
        }
    },
    {
        name: { en: 'Women Helpline', hi: 'महिला हेल्पलाइन' },
        number: '181',
        tel: '181',
        description: {
            en: 'Support for women in distress',
            hi: 'कठिन परिस्थिति में महिलाओं के लिए सहायता'
        }
    },
    {
        name: { en: 'Elder Helpline', hi: 'वरिष्ठ नागरिक हेल्पलाइन' },
        number: '14567',
        tel: '14567',
        description: {
            en: 'Support for elders including care and protection help',
            hi: 'वरिष्ठ नागरिकों के लिए देखभाल और सुरक्षा सहायता'
        }
    },
    {
        name: { en: 'Anti-Ragging Helpline', hi: 'एंटी-रैगिंग हेल्पलाइन' },
        number: '1800-180-5522',
        tel: '18001805522',
        description: {
            en: 'Student safety and immediate support',
            hi: 'छात्र सुरक्षा और त्वरित सहायता'
        }
    }
];

function getCategoryLanguagePack() {
    return categoryCopy[selectedLanguage === 'hi' ? 'hi' : 'en'];
}

function getQuestionBankForCategory() {
    const banks = window.MANOSAKHA_QUESTION_BANKS || {};
    return banks[selectedUserCategory] || [];
}

function updateHeaderTextFromLanguage() {
    if (!selectedLanguage) return;
    const translations = getTranslations();
    document.getElementById('headerTitle').textContent = translations.headerTitle;
    document.getElementById('headerSubtitle').textContent = translations.headerSubtitle;
}

function updateCategoryScreenContent() {
    const pack = getCategoryLanguagePack();
    document.getElementById('categoryTitle').textContent = pack.title;
    document.getElementById('categorySubtitle').textContent = pack.subtitle;
    document.getElementById('categoryBackBtn').textContent = pack.back;

    [
        ['categoryStudent', 'student'],
        ['categoryWorking', 'workingProfessional'],
        ['categorySenior', 'seniorCitizen'],
        ['categoryGeneral', 'general']
    ].forEach(([elementId, key]) => {
        const item = pack[key];
        const element = document.getElementById(elementId);
        if (element) {
            element.innerHTML = `
                <span class="category-label">
                    <span class="category-name">${item.name}</span>
                    <span class="category-note">${item.note}</span>
                </span>
            `;
        }
    });
}

function renderEmergencyMenu() {
    const pack = getCategoryLanguagePack();
    const detailsList = document.querySelectorAll('[data-emergency-menu]');
    if (!detailsList.length) return;

    detailsList.forEach(details => {
        const label = details.querySelector('[data-emergency-label]');
        const dropdown = details.querySelector('[data-emergency-dropdown]');
        if (!label || !dropdown) return;

        label.textContent = pack.emergencyMenu;
        dropdown.innerHTML = `
            <div class="emergency-dropdown-title">${pack.emergencyTitle}</div>
            <div class="emergency-dropdown-note">${pack.emergencyNote}</div>
            <div class="emergency-list">
                ${officialIndiaHelplines.map(item => `
                    <div class="emergency-item">
                        <div class="emergency-item-title">${item.name[selectedLanguage === 'hi' ? 'hi' : 'en']}</div>
                        <a class="emergency-item-number" href="tel:${item.tel}">${item.number}</a>
                        <div class="emergency-item-desc">${item.description[selectedLanguage === 'hi' ? 'hi' : 'en']}</div>
                    </div>
                `).join('')}
            </div>
        `;
    });
}

function setupEmergencyMenus() {
    const detailsList = Array.from(document.querySelectorAll('[data-emergency-menu]'));
    if (!detailsList.length) return;

    detailsList.forEach(details => {
        details.addEventListener('toggle', () => {
            if (!details.open) return;
            detailsList.forEach(other => {
                if (other !== details) {
                    other.open = false;
                }
            });
        });
    });

    document.addEventListener('click', event => {
        detailsList.forEach(details => {
            if (!details.contains(event.target)) {
                details.open = false;
            }
        });
    });
}

function buildOfficialResourceCards() {
    const isHindi = selectedLanguage === 'hi';
    return `
        <div class="resource-list">
            ${officialIndiaHelplines.map(item => `
                <div class="resource-item">
                    <strong>${item.name[isHindi ? 'hi' : 'en']}</strong>
                    <div class="link">${item.number}</div>
                    <div class="description">${item.description[isHindi ? 'hi' : 'en']}</div>
                    <div class="resource-meta">${getCategoryLanguagePack().emergencyMeta}</div>
                </div>
            `).join('')}
        </div>
    `;
}

function selectLanguage(lang) {
    selectedLanguage = lang;
    initAudioContext();
    playSoftBeep(520, 0.15);
    updateHeaderTextFromLanguage();
    updateCategoryScreenContent();
    renderEmergencyMenu();
    document.getElementById('languageScreen').style.display = 'none';
    document.getElementById('categoryScreen').style.display = 'flex';
}

function goBackToLanguage() {
    playSoftBeep(440, 0.12);
    selectedUserCategory = null;
    document.getElementById('categoryScreen').style.display = 'none';
    document.getElementById('languageScreen').style.display = 'flex';
}

function selectUserCategory(category) {
    selectedUserCategory = category;
    playSoftBeep(600, 0.14);
    document.getElementById('categoryScreen').style.display = 'none';
    document.getElementById('mainContainer').style.display = 'flex';
    updateHeaderTextFromLanguage();
    renderEmergencyMenu();

    setTimeout(() => {
        startApp();
    }, 400);
}

function startApp() {
    chatArea = document.getElementById('chatArea');
    optionsArea = document.getElementById('optionsArea');
    inputArea = document.getElementById('inputArea');
    userInput = document.getElementById('userInput');
    sendBtn = document.getElementById('sendBtn');
    progressBar = document.getElementById('progressBar');
    progressText = document.getElementById('progressText');

    const t = getTranslations();
    userInput.placeholder = t.typePlaceholder;
    sendBtn.textContent = t.send;

    currentQuestionIndex = 0;
    totalScore = 0;
    chatArea.innerHTML = '';
    clearOptions();
    disableUserInput();
    cleanupBubbleGame();
    progressBar.style.width = '0%';
    progressText.textContent = `${t.questionOf} 1 ${t.of} ${QUESTIONS_PER_SESSION}`;

    if (!chatInteractionBindingsReady) {
        window.addEventListener('resize', () => {
            clearTimeout(chatResizeTimeout);
            chatResizeTimeout = setTimeout(() => scrollChatToBottom('auto'), 120);
        });

        userInput.addEventListener('focus', () => {
            setTimeout(() => scrollChatToBottom('auto'), 150);
        });

        chatInteractionBindingsReady = true;
    }

    selectedQuestions = getRandomQuestions(QUESTIONS_PER_SESSION);

    setTimeout(() => {
        displayMessage(t.greeting1, 'bot');
        setTimeout(() => {
            displayMessage(t.greeting2, 'bot');
            setTimeout(() => {
                displayMessage(getCategoryLanguagePack().intro[selectedUserCategory], 'bot');
                setTimeout(() => {
                    startQuestionnaire();
                }, 1500);
            }, 1700);
        }, 1800);
    }, 500);
}

function getRandomQuestions(count) {
    const categoryQuestions = getQuestionBankForCategory();
    if (categoryQuestions.length) {
        return shuffleArray([...categoryQuestions]).slice(0, count);
    }

    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function offerResources() {
    clearOptions();
    const t = getTranslations();

    displayMessage(t.resources, 'bot');

    setTimeout(() => {
        displayMessage(buildOfficialResourceCards(), 'bot', true);
        setTimeout(() => {
            showFinalOptions();
        }, 2000);
    }, 1000);
}

window.addEventListener('DOMContentLoaded', () => {
    updateCategoryScreenContent();
    renderEmergencyMenu();
    setupEmergencyMenus();
});
