// ============================================================
// NEUROPLASTICITY JOURNAL - Apps Script Backend
// Sheet ID: 1QP3AwRprzs6qiXtsESWqEhZbAnZm_dt4hULcFDVbud8
// ============================================================

var SHEET_ID = '1QP3AwRprzs6qiXtsESWqEhZbAnZm_dt4hULcFDVbud8';

// ============================================================
// QUESTION BANK
// ============================================================

var QUESTIONS = [
  // --- AWARENESS (depth 1-3) ---
  { id: 'awareness_1',  category: 'AWARENESS', text: 'What thought has been occupying my mind most today?', depth: 1, sessionType: 'both' },
  { id: 'awareness_2',  category: 'AWARENESS', text: 'Where in my body do I feel tension right now?', depth: 1, sessionType: 'both' },
  { id: 'awareness_3',  category: 'AWARENESS', text: 'What am I avoiding thinking about?', depth: 1, sessionType: 'both' },
  { id: 'awareness_4',  category: 'AWARENESS', text: 'What was the first thing I noticed when I woke up today?', depth: 1, sessionType: 'morning' },
  { id: 'awareness_5',  category: 'AWARENESS', text: 'What noise or sensation is present in my environment right now?', depth: 1, sessionType: 'both' },
  { id: 'awareness_6',  category: 'AWARENESS', text: 'What story am I telling myself about a current situation?', depth: 2, sessionType: 'both' },
  { id: 'awareness_7',  category: 'AWARENESS', text: 'What assumption am I making that I haven\'t examined?', depth: 2, sessionType: 'both' },
  { id: 'awareness_8',  category: 'AWARENESS', text: 'What judgment did I make today that surprised me?', depth: 2, sessionType: 'evening' },
  { id: 'awareness_9',  category: 'AWARENESS', text: 'When was I most present today, and when was I most distracted?', depth: 2, sessionType: 'evening' },
  { id: 'awareness_10', category: 'AWARENESS', text: 'What belief is shaping how I see a current challenge?', depth: 2, sessionType: 'both' },
  { id: 'awareness_11', category: 'AWARENESS', text: 'What am I unconsciously broadcasting to the people around me?', depth: 3, sessionType: 'both' },
  { id: 'awareness_12', category: 'AWARENESS', text: 'What part of myself am I not allowing to be seen today?', depth: 3, sessionType: 'both' },
  { id: 'awareness_13', category: 'AWARENESS', text: 'If I observed my thoughts as a scientist, what pattern would I report?', depth: 3, sessionType: 'both' },
  { id: 'awareness_14', category: 'AWARENESS', text: 'What am I pretending not to know?', depth: 3, sessionType: 'both' },
  { id: 'awareness_15', category: 'AWARENESS', text: 'Where is the gap between who I present myself to be and who I actually am right now?', depth: 3, sessionType: 'both' },
  { id: 'awareness_16', category: 'AWARENESS', text: 'What recurring thought am I ready to examine more closely?', depth: 2, sessionType: 'both' },
  { id: 'awareness_17', category: 'AWARENESS', text: 'What did my body try to tell me today that my mind dismissed?', depth: 2, sessionType: 'evening' },

  // --- EMOTIONS (depth 1-3) ---
  { id: 'emotions_1',  category: 'EMOTIONS', text: 'What emotion is strongest in me right now?', depth: 1, sessionType: 'both' },
  { id: 'emotions_2',  category: 'EMOTIONS', text: 'When did I feel most at peace today?', depth: 1, sessionType: 'evening' },
  { id: 'emotions_3',  category: 'EMOTIONS', text: 'What emotion am I resisting right now?', depth: 1, sessionType: 'both' },
  { id: 'emotions_4',  category: 'EMOTIONS', text: 'What feeling do I want to carry into the day today?', depth: 1, sessionType: 'morning' },
  { id: 'emotions_5',  category: 'EMOTIONS', text: 'What feeling surprised me today?', depth: 1, sessionType: 'evening' },
  { id: 'emotions_6',  category: 'EMOTIONS', text: 'What emotion have I been carrying for more than a week?', depth: 2, sessionType: 'both' },
  { id: 'emotions_7',  category: 'EMOTIONS', text: 'When was the last time I let myself fully feel an emotion without trying to fix it?', depth: 2, sessionType: 'both' },
  { id: 'emotions_8',  category: 'EMOTIONS', text: 'What is the emotion underneath the emotion I just named?', depth: 2, sessionType: 'both' },
  { id: 'emotions_9',  category: 'EMOTIONS', text: 'Which of my emotions today was a reaction, and which was a response?', depth: 2, sessionType: 'evening' },
  { id: 'emotions_10', category: 'EMOTIONS', text: 'What fear is masquerading as another emotion right now?', depth: 2, sessionType: 'both' },
  { id: 'emotions_11', category: 'EMOTIONS', text: 'What emotion would I experience if I let go of a current worry?', depth: 3, sessionType: 'both' },
  { id: 'emotions_12', category: 'EMOTIONS', text: 'What feeling am I most afraid to acknowledge?', depth: 3, sessionType: 'both' },
  { id: 'emotions_13', category: 'EMOTIONS', text: 'How have my emotions served as information today rather than as obstacles?', depth: 3, sessionType: 'evening' },
  { id: 'emotions_14', category: 'EMOTIONS', text: 'What emotion, if I honored it, would change how I\'m living?', depth: 3, sessionType: 'both' },
  { id: 'emotions_15', category: 'EMOTIONS', text: 'What childhood emotion keeps showing up in adult situations?', depth: 3, sessionType: 'both' },
  { id: 'emotions_16', category: 'EMOTIONS', text: 'How did I manage my emotional energy today?', depth: 2, sessionType: 'evening' },
  { id: 'emotions_17', category: 'EMOTIONS', text: 'What emotion am I most comfortable expressing, and which do I suppress?', depth: 2, sessionType: 'both' },

  // --- PATTERNS (depth 1-3) ---
  { id: 'patterns_1',  category: 'PATTERNS', text: 'What thought pattern did I notice repeating today?', depth: 1, sessionType: 'both' },
  { id: 'patterns_2',  category: 'PATTERNS', text: 'When did I fall into black-and-white thinking today?', depth: 1, sessionType: 'evening' },
  { id: 'patterns_3',  category: 'PATTERNS', text: 'What automatic reaction would I change if I could?', depth: 1, sessionType: 'both' },
  { id: 'patterns_4',  category: 'PATTERNS', text: 'What habit did I follow automatically without questioning it?', depth: 1, sessionType: 'evening' },
  { id: 'patterns_5',  category: 'PATTERNS', text: 'What situation triggers my most defensive response?', depth: 2, sessionType: 'both' },
  { id: 'patterns_6',  category: 'PATTERNS', text: 'When do I tend to procrastinate, and what emotion precedes it?', depth: 2, sessionType: 'both' },
  { id: 'patterns_7',  category: 'PATTERNS', text: 'What pattern in my relationships keeps appearing in different people?', depth: 2, sessionType: 'both' },
  { id: 'patterns_8',  category: 'PATTERNS', text: 'What coping mechanism did I reach for today, and did it actually help?', depth: 2, sessionType: 'evening' },
  { id: 'patterns_9',  category: 'PATTERNS', text: 'Where am I applying an old solution to a new problem?', depth: 2, sessionType: 'both' },
  { id: 'patterns_10', category: 'PATTERNS', text: 'What thought do I have every morning that shapes my entire day?', depth: 2, sessionType: 'morning' },
  { id: 'patterns_11', category: 'PATTERNS', text: 'What pattern am I repeating that I inherited but never chose?', depth: 3, sessionType: 'both' },
  { id: 'patterns_12', category: 'PATTERNS', text: 'Where am I being consistent in ways that no longer serve me?', depth: 3, sessionType: 'both' },
  { id: 'patterns_13', category: 'PATTERNS', text: 'What narrative about myself am I maintaining through selective memory?', depth: 3, sessionType: 'both' },
  { id: 'patterns_14', category: 'PATTERNS', text: 'How does my current thinking pattern protect a belief I hold about myself?', depth: 3, sessionType: 'both' },
  { id: 'patterns_15', category: 'PATTERNS', text: 'What self-sabotage pattern showed up today, and what was it protecting me from?', depth: 3, sessionType: 'evening' },
  { id: 'patterns_16', category: 'PATTERNS', text: 'What assumption do I make about situations before I have all the information?', depth: 2, sessionType: 'both' },
  { id: 'patterns_17', category: 'PATTERNS', text: 'In what ways do I seek approval today, and from whom?', depth: 2, sessionType: 'evening' },

  // --- GROWTH (depth 1-3) ---
  { id: 'growth_1',  category: 'GROWTH', text: 'What challenged my comfort zone today?', depth: 1, sessionType: 'both' },
  { id: 'growth_2',  category: 'GROWTH', text: 'What new perspective did I gain today?', depth: 1, sessionType: 'evening' },
  { id: 'growth_3',  category: 'GROWTH', text: 'What progress, no matter how small, did I make today?', depth: 1, sessionType: 'evening' },
  { id: 'growth_4',  category: 'GROWTH', text: 'What do I want to learn or improve in the next 24 hours?', depth: 1, sessionType: 'morning' },
  { id: 'growth_5',  category: 'GROWTH', text: 'What mistake taught me something valuable recently?', depth: 1, sessionType: 'both' },
  { id: 'growth_6',  category: 'GROWTH', text: 'Where did I choose growth over comfort today?', depth: 2, sessionType: 'evening' },
  { id: 'growth_7',  category: 'GROWTH', text: 'What skill am I building slowly that will matter enormously?', depth: 2, sessionType: 'both' },
  { id: 'growth_8',  category: 'GROWTH', text: 'What feedback did I receive (or need to receive) that I\'m reluctant to accept?', depth: 2, sessionType: 'both' },
  { id: 'growth_9',  category: 'GROWTH', text: 'What would my most evolved self do differently in a situation I faced today?', depth: 2, sessionType: 'evening' },
  { id: 'growth_10', category: 'GROWTH', text: 'What fear of failure held me back today?', depth: 2, sessionType: 'evening' },
  { id: 'growth_11', category: 'GROWTH', text: 'What version of myself am I mourning, and what version am I becoming?', depth: 3, sessionType: 'both' },
  { id: 'growth_12', category: 'GROWTH', text: 'What growth requires me to disappoint someone?', depth: 3, sessionType: 'both' },
  { id: 'growth_13', category: 'GROWTH', text: 'What story about my limitations am I finally ready to challenge?', depth: 3, sessionType: 'both' },
  { id: 'growth_14', category: 'GROWTH', text: 'Where is my identity getting in the way of my growth?', depth: 3, sessionType: 'both' },
  { id: 'growth_15', category: 'GROWTH', text: 'What does the person I want to become know that I\'m not yet willing to accept?', depth: 3, sessionType: 'both' },
  { id: 'growth_16', category: 'GROWTH', text: 'What uncomfortable truth am I closer to accepting than I was a month ago?', depth: 2, sessionType: 'both' },
  { id: 'growth_17', category: 'GROWTH', text: 'What one action today moved me closer to who I want to be?', depth: 1, sessionType: 'evening' },

  // --- CONNECTIONS (depth 1-3) ---
  { id: 'connections_1',  category: 'CONNECTIONS', text: 'Who made a positive impact on me today?', depth: 1, sessionType: 'evening' },
  { id: 'connections_2',  category: 'CONNECTIONS', text: 'What conversation left the biggest impression on me?', depth: 1, sessionType: 'evening' },
  { id: 'connections_3',  category: 'CONNECTIONS', text: 'How did I show up for someone else today?', depth: 1, sessionType: 'evening' },
  { id: 'connections_4',  category: 'CONNECTIONS', text: 'Who do I want to reach out to today, and why have I been hesitating?', depth: 1, sessionType: 'morning' },
  { id: 'connections_5',  category: 'CONNECTIONS', text: 'What relationship is asking for more of my attention?', depth: 1, sessionType: 'both' },
  { id: 'connections_6',  category: 'CONNECTIONS', text: 'Where do I feel misunderstood in a relationship, and how am I contributing?', depth: 2, sessionType: 'both' },
  { id: 'connections_7',  category: 'CONNECTIONS', text: 'What boundary did I set or fail to set today?', depth: 2, sessionType: 'evening' },
  { id: 'connections_8',  category: 'CONNECTIONS', text: 'What do I need from my relationships that I\'m not asking for?', depth: 2, sessionType: 'both' },
  { id: 'connections_9',  category: 'CONNECTIONS', text: 'What am I projecting onto someone close to me?', depth: 2, sessionType: 'both' },
  { id: 'connections_10', category: 'CONNECTIONS', text: 'When did I truly listen today without planning my response?', depth: 2, sessionType: 'evening' },
  { id: 'connections_11', category: 'CONNECTIONS', text: 'What relationship dynamic am I maintaining out of habit rather than choice?', depth: 3, sessionType: 'both' },
  { id: 'connections_12', category: 'CONNECTIONS', text: 'Where do I withhold vulnerability in relationships, and what am I protecting?', depth: 3, sessionType: 'both' },
  { id: 'connections_13', category: 'CONNECTIONS', text: 'What would my most meaningful relationship look like if I were fully myself in it?', depth: 3, sessionType: 'both' },
  { id: 'connections_14', category: 'CONNECTIONS', text: 'What pattern from my family of origin is active in my current relationships?', depth: 3, sessionType: 'both' },
  { id: 'connections_15', category: 'CONNECTIONS', text: 'How am I choosing connection or isolation today, and why?', depth: 2, sessionType: 'both' },
  { id: 'connections_16', category: 'CONNECTIONS', text: 'What role do I play in a recurring conflict, and can I change it?', depth: 3, sessionType: 'both' },
  { id: 'connections_17', category: 'CONNECTIONS', text: 'Who in my life consistently brings out the best in me?', depth: 1, sessionType: 'both' },

  // --- BODY_MIND (depth 1-3) ---
  { id: 'body_mind_1',  category: 'BODY_MIND', text: 'How did my sleep affect my thoughts and mood today?', depth: 1, sessionType: 'morning' },
  { id: 'body_mind_2',  category: 'BODY_MIND', text: 'When did my body signal something my mind was ignoring?', depth: 1, sessionType: 'evening' },
  { id: 'body_mind_3',  category: 'BODY_MIND', text: 'How did physical activity (or its absence) influence my mental state today?', depth: 1, sessionType: 'both' },
  { id: 'body_mind_4',  category: 'BODY_MIND', text: 'What physical sensation is most present in my body right now?', depth: 1, sessionType: 'both' },
  { id: 'body_mind_5',  category: 'BODY_MIND', text: 'How did what I ate affect my energy and focus today?', depth: 1, sessionType: 'evening' },
  { id: 'body_mind_6',  category: 'BODY_MIND', text: 'What does my body need that I\'ve been neglecting?', depth: 2, sessionType: 'both' },
  { id: 'body_mind_7',  category: 'BODY_MIND', text: 'Where in my body do I hold stress, and what triggers it?', depth: 2, sessionType: 'both' },
  { id: 'body_mind_8',  category: 'BODY_MIND', text: 'How does my posture or physical state reflect my mental state right now?', depth: 2, sessionType: 'both' },
  { id: 'body_mind_9',  category: 'BODY_MIND', text: 'What physical ritual could I build to signal transition between mental states?', depth: 2, sessionType: 'both' },
  { id: 'body_mind_10', category: 'BODY_MIND', text: 'When do I feel most mentally sharp, and what physical conditions support that?', depth: 2, sessionType: 'morning' },
  { id: 'body_mind_11', category: 'BODY_MIND', text: 'What does my nervous system feel like right now — activated, settled, or numb?', depth: 3, sessionType: 'both' },
  { id: 'body_mind_12', category: 'BODY_MIND', text: 'What somatic memory came up today (a physical feeling tied to a past experience)?', depth: 3, sessionType: 'both' },
  { id: 'body_mind_13', category: 'BODY_MIND', text: 'How is my relationship with rest — am I allowing real recovery or just avoiding?', depth: 3, sessionType: 'both' },
  { id: 'body_mind_14', category: 'BODY_MIND', text: 'What does my body know about a situation that my rational mind is overriding?', depth: 3, sessionType: 'both' },
  { id: 'body_mind_15', category: 'BODY_MIND', text: 'How did I resource or deplete my physical energy today?', depth: 2, sessionType: 'evening' },
  { id: 'body_mind_16', category: 'BODY_MIND', text: 'What would it feel like in my body if the weight I\'m carrying were lifted?', depth: 3, sessionType: 'both' },
  { id: 'body_mind_17', category: 'BODY_MIND', text: 'How did I breathe today — shallow and tight, or deep and open?', depth: 1, sessionType: 'both' },

  // --- PURPOSE (depth 1-3) ---
  { id: 'purpose_1',  category: 'PURPOSE', text: 'What felt meaningful to me today?', depth: 1, sessionType: 'both' },
  { id: 'purpose_2',  category: 'PURPOSE', text: 'When did my actions align with my values today?', depth: 1, sessionType: 'evening' },
  { id: 'purpose_3',  category: 'PURPOSE', text: 'What core value guided my decisions today?', depth: 1, sessionType: 'evening' },
  { id: 'purpose_4',  category: 'PURPOSE', text: 'What one thing do I want to give my full attention to today?', depth: 1, sessionType: 'morning' },
  { id: 'purpose_5',  category: 'PURPOSE', text: 'What would I do today if I knew it mattered enormously?', depth: 1, sessionType: 'morning' },
  { id: 'purpose_6',  category: 'PURPOSE', text: 'Where did I feel a sense of flow or effortless engagement today?', depth: 2, sessionType: 'evening' },
  { id: 'purpose_7',  category: 'PURPOSE', text: 'What activity do I do where time disappears — and how much of my life includes it?', depth: 2, sessionType: 'both' },
  { id: 'purpose_8',  category: 'PURPOSE', text: 'What value am I compromising, and why am I allowing it?', depth: 2, sessionType: 'both' },
  { id: 'purpose_9',  category: 'PURPOSE', text: 'What would I regret not having done in five years if I keep going as I am?', depth: 2, sessionType: 'both' },
  { id: 'purpose_10', category: 'PURPOSE', text: 'What drives me beyond comfort and convenience?', depth: 2, sessionType: 'both' },
  { id: 'purpose_11', category: 'PURPOSE', text: 'What is the thread that connects the things that have mattered most in my life?', depth: 3, sessionType: 'both' },
  { id: 'purpose_12', category: 'PURPOSE', text: 'What am I building, and does it reflect what I believe in?', depth: 3, sessionType: 'both' },
  { id: 'purpose_13', category: 'PURPOSE', text: 'If I weren\'t afraid of judgment, what purpose would I pursue?', depth: 3, sessionType: 'both' },
  { id: 'purpose_14', category: 'PURPOSE', text: 'What does a life well-lived mean to me, not to others?', depth: 3, sessionType: 'both' },
  { id: 'purpose_15', category: 'PURPOSE', text: 'What contribution do I want to be remembered for?', depth: 3, sessionType: 'both' },
  { id: 'purpose_16', category: 'PURPOSE', text: 'What part of my purpose am I procrastinating on right now?', depth: 2, sessionType: 'both' },
  { id: 'purpose_17', category: 'PURPOSE', text: 'What does meaningful work feel like in my body — and when did I last feel it?', depth: 2, sessionType: 'both' },

  // --- CREATIVITY (depth 1-3) ---
  { id: 'creativity_1',  category: 'CREATIVITY', text: 'What unexpected idea came to me today?', depth: 1, sessionType: 'both' },
  { id: 'creativity_2',  category: 'CREATIVITY', text: 'What conventional wisdom am I starting to question?', depth: 1, sessionType: 'both' },
  { id: 'creativity_3',  category: 'CREATIVITY', text: 'What problem could I approach in a completely different way?', depth: 1, sessionType: 'both' },
  { id: 'creativity_4',  category: 'CREATIVITY', text: 'What would I create today if I had no constraints?', depth: 1, sessionType: 'morning' },
  { id: 'creativity_5',  category: 'CREATIVITY', text: 'What sparked my curiosity today?', depth: 1, sessionType: 'both' },
  { id: 'creativity_6',  category: 'CREATIVITY', text: 'What would I do differently if I knew I couldn\'t fail?', depth: 2, sessionType: 'both' },
  { id: 'creativity_7',  category: 'CREATIVITY', text: 'What solution to a problem have I been too afraid to try?', depth: 2, sessionType: 'both' },
  { id: 'creativity_8',  category: 'CREATIVITY', text: 'What rules am I following that no one actually made up?', depth: 2, sessionType: 'both' },
  { id: 'creativity_9',  category: 'CREATIVITY', text: 'Where did I limit my thinking today by defaulting to what I already know?', depth: 2, sessionType: 'evening' },
  { id: 'creativity_10', category: 'CREATIVITY', text: 'What metaphor best describes the challenge I\'m facing right now?', depth: 2, sessionType: 'both' },
  { id: 'creativity_11', category: 'CREATIVITY', text: 'What would I create or do differently if I stopped seeking approval?', depth: 3, sessionType: 'both' },
  { id: 'creativity_12', category: 'CREATIVITY', text: 'What idea keeps returning to me that I\'ve been dismissing as impractical?', depth: 3, sessionType: 'both' },
  { id: 'creativity_13', category: 'CREATIVITY', text: 'What would thinking like a child solve that thinking like an adult can\'t?', depth: 3, sessionType: 'both' },
  { id: 'creativity_14', category: 'CREATIVITY', text: 'What assumptions about myself am I treating as facts?', depth: 3, sessionType: 'both' },
  { id: 'creativity_15', category: 'CREATIVITY', text: 'What creative expression have I been suppressing, and why?', depth: 3, sessionType: 'both' },
  { id: 'creativity_16', category: 'CREATIVITY', text: 'What existing idea could I combine in a new way to solve a current problem?', depth: 2, sessionType: 'both' },
  { id: 'creativity_17', category: 'CREATIVITY', text: 'When did play or humor unlock something serious for me today?', depth: 2, sessionType: 'evening' },

  // --- GRATITUDE (depth 1-3) ---
  { id: 'gratitude_1',  category: 'GRATITUDE', text: 'What three specific things am I genuinely grateful for today?', depth: 1, sessionType: 'both' },
  { id: 'gratitude_2',  category: 'GRATITUDE', text: 'What ordinary thing do I take completely for granted?', depth: 1, sessionType: 'both' },
  { id: 'gratitude_3',  category: 'GRATITUDE', text: 'What challenge am I grateful for in disguise?', depth: 1, sessionType: 'both' },
  { id: 'gratitude_4',  category: 'GRATITUDE', text: 'What privilege or advantage do I rarely acknowledge?', depth: 1, sessionType: 'both' },
  { id: 'gratitude_5',  category: 'GRATITUDE', text: 'Who has helped me get to where I am that I\'ve never properly thanked?', depth: 1, sessionType: 'both' },
  { id: 'gratitude_6',  category: 'GRATITUDE', text: 'What small moment today was actually a gift?', depth: 2, sessionType: 'evening' },
  { id: 'gratitude_7',  category: 'GRATITUDE', text: 'What about my current struggle will I eventually be grateful for?', depth: 2, sessionType: 'both' },
  { id: 'gratitude_8',  category: 'GRATITUDE', text: 'What capacity or strength do I have that I dismiss as ordinary?', depth: 2, sessionType: 'both' },
  { id: 'gratitude_9',  category: 'GRATITUDE', text: 'What part of my life would I miss terribly if it disappeared tomorrow?', depth: 2, sessionType: 'both' },
  { id: 'gratitude_10', category: 'GRATITUDE', text: 'What difficult experience am I now grateful for because of what it taught me?', depth: 2, sessionType: 'both' },
  { id: 'gratitude_11', category: 'GRATITUDE', text: 'How does practicing gratitude change what I notice in a day?', depth: 3, sessionType: 'both' },
  { id: 'gratitude_12', category: 'GRATITUDE', text: 'What about my past — even the painful parts — am I beginning to make peace with?', depth: 3, sessionType: 'both' },
  { id: 'gratitude_13', category: 'GRATITUDE', text: 'What would I tell my younger self about the things they were worried about?', depth: 3, sessionType: 'both' },
  { id: 'gratitude_14', category: 'GRATITUDE', text: 'Where has someone\'s flawed love actually been the best they could give?', depth: 3, sessionType: 'both' },
  { id: 'gratitude_15', category: 'GRATITUDE', text: 'What abundance exists in my life that I frame as scarcity?', depth: 3, sessionType: 'both' },
  { id: 'gratitude_16', category: 'GRATITUDE', text: 'What am I grateful for about my own character?', depth: 2, sessionType: 'both' },
  { id: 'gratitude_17', category: 'GRATITUDE', text: 'What simple pleasure brought me joy today?', depth: 1, sessionType: 'evening' },

  // --- FUTURE_SELF (depth 1-3) ---
  { id: 'future_self_1',  category: 'FUTURE_SELF', text: 'What does my ideal self look like in 6 months?', depth: 1, sessionType: 'both' },
  { id: 'future_self_2',  category: 'FUTURE_SELF', text: 'What one change would have the biggest positive impact on my life?', depth: 1, sessionType: 'both' },
  { id: 'future_self_3',  category: 'FUTURE_SELF', text: 'What daily habit, if started today, would transform my life in a year?', depth: 1, sessionType: 'morning' },
  { id: 'future_self_4',  category: 'FUTURE_SELF', text: 'What does the version of me I want to become believe about themselves?', depth: 1, sessionType: 'both' },
  { id: 'future_self_5',  category: 'FUTURE_SELF', text: 'What am I building toward today that matters in ten years?', depth: 1, sessionType: 'both' },
  { id: 'future_self_6',  category: 'FUTURE_SELF', text: 'What decision am I facing where my future self would have clear clarity?', depth: 2, sessionType: 'both' },
  { id: 'future_self_7',  category: 'FUTURE_SELF', text: 'What version of me am I most afraid to become?', depth: 2, sessionType: 'both' },
  { id: 'future_self_8',  category: 'FUTURE_SELF', text: 'What is my future self doing on an ordinary Tuesday that my current self is not?', depth: 2, sessionType: 'both' },
  { id: 'future_self_9',  category: 'FUTURE_SELF', text: 'What would I need to believe about myself to make my biggest goal feel possible?', depth: 2, sessionType: 'both' },
  { id: 'future_self_10', category: 'FUTURE_SELF', text: 'What am I doing right now that my future self will thank me for?', depth: 2, sessionType: 'morning' },
  { id: 'future_self_11', category: 'FUTURE_SELF', text: 'Who do I need to become before the life I want is sustainable?', depth: 3, sessionType: 'both' },
  { id: 'future_self_12', category: 'FUTURE_SELF', text: 'What identity am I holding onto that is incompatible with my next chapter?', depth: 3, sessionType: 'both' },
  { id: 'future_self_13', category: 'FUTURE_SELF', text: 'What would the 80-year-old version of me wish the current version had prioritized?', depth: 3, sessionType: 'both' },
  { id: 'future_self_14', category: 'FUTURE_SELF', text: 'What transition am I in right now, and how can I honor it?', depth: 3, sessionType: 'both' },
  { id: 'future_self_15', category: 'FUTURE_SELF', text: 'What am I becoming by making the choices I\'m making today?', depth: 3, sessionType: 'both' },
  { id: 'future_self_16', category: 'FUTURE_SELF', text: 'What legacy am I beginning to build right now?', depth: 2, sessionType: 'both' },
  { id: 'future_self_17', category: 'FUTURE_SELF', text: 'What one quality would I most like to grow into over the next 90 days?', depth: 2, sessionType: 'both' }
];

var ALL_CATEGORIES = ['AWARENESS', 'EMOTIONS', 'PATTERNS', 'GROWTH', 'CONNECTIONS', 'BODY_MIND', 'PURPOSE', 'CREATIVITY', 'GRATITUDE', 'FUTURE_SELF'];

var STOP_WORDS = new Set([
  'the','a','an','is','was','are','were','be','been','being','have','has','had',
  'do','does','did','will','would','could','should','may','might','shall','can',
  'need','dare','ought','used','to','of','in','for','on','with','at','by','from',
  'up','about','into','through','during','before','after','above','below','between',
  'out','off','over','under','again','further','then','once','and','but','or','nor',
  'so','yet','both','either','neither','not','no','only','own','same','than','too',
  'very','just','because','as','until','while','if','although','though','since',
  'when','where','who','which','that','what','how','i','me','my','myself','we',
  'our','ours','ourselves','you','your','yours','yourself','he','him','his',
  'himself','she','her','hers','herself','it','its','itself','they','them','their',
  'theirs','themselves','this','these','those','am','more','most','other','some',
  'any','all','each','every','few','more','also','like','just','even','still',
  'back','new','old','first','last','long','great','good','feel','felt','today',
  'day','time','think','know','want','really','well','going','make','thing','things'
]);

// ============================================================
// ROUTING
// ============================================================

function doGet(e) {
  try {
    var action = e.parameter.action;
    var response;

    switch (action) {
      case 'init':
        response = handleInit();
        break;
      case 'getSession':
        response = handleGetSession();
        break;
      case 'getHistory':
        response = handleGetHistory(
          parseInt(e.parameter.limit)  || 30,
          parseInt(e.parameter.offset) || 0
        );
        break;
      case 'getInsights':
        response = handleGetInsights();
        break;
      case 'getProfile':
        response = handleGetProfile();
        break;
      default:
        response = { error: 'Unknown action: ' + action };
    }

    return buildResponse(response);
  } catch (err) {
    return buildResponse({ error: err.toString(), stack: err.stack });
  }
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var action = body.action;
    var response;

    switch (action) {
      case 'saveEntry':
        response = handleSaveEntry(body);
        break;
      case 'analyzeWithAI':
        response = handleAnalyzeWithAI(body);
        break;
      default:
        response = { error: 'Unknown action: ' + action };
    }

    return buildResponse(response);
  } catch (err) {
    return buildResponse({ error: err.toString(), stack: err.stack });
  }
}

function buildResponse(data) {
  var output = ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
  return output;
}

// ============================================================
// SHEET SETUP
// ============================================================

function setupSheets() {
  var ss = SpreadsheetApp.openById(SHEET_ID);

  ensureSheet(ss, 'Journal',   ['timestamp','date','session_type','question_id','category','question','answer']);
  ensureSheet(ss, 'CheckIns',  ['timestamp','date','session_type','mood','energy','clarity','sleep_quality','one_word_feeling']);
  ensureSheet(ss, 'Insights',  ['date','type','content','confidence','source_dates']);
  ensureSheet(ss, 'Config',    ['key','value']);

  // Seed Config defaults if empty
  var configSheet = ss.getSheetByName('Config');
  var rows = configSheet.getDataRange().getValues();
  var keys = rows.slice(1).map(function(r) { return r[0]; });

  var defaults = [
    ['first_entry_date', ''],
    ['streak', '0'],
    ['total_sessions', '0'],
    ['ai_api_key', ''],
    ['last_categories', '']
  ];

  defaults.forEach(function(pair) {
    if (keys.indexOf(pair[0]) === -1) {
      configSheet.appendRow(pair);
    }
  });

  return { success: true, message: 'Sheets initialized' };
}

function ensureSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function handleInit() {
  return setupSheets();
}

// ============================================================
// CONFIG HELPERS
// ============================================================

function getConfig() {
  var ss    = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName('Config');
  if (!sheet) return {};
  var rows  = sheet.getDataRange().getValues().slice(1);
  var cfg   = {};
  rows.forEach(function(r) { if (r[0]) cfg[r[0]] = r[1]; });
  return cfg;
}

function setConfigValue(key, value) {
  var ss    = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName('Config');
  if (!sheet) return;
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][0] === key) {
      sheet.getRange(i + 1, 2).setValue(value);
      return;
    }
  }
  sheet.appendRow([key, value]);
}

// ============================================================
// SESSION HANDLER
// ============================================================

function handleGetSession() {
  setupSheets();

  var ss         = SpreadsheetApp.openById(SHEET_ID);
  var cfg        = getConfig();
  var now        = new Date();
  var todayStr   = formatDate(now);
  var sessionType = now.getHours() < 14 ? 'morning' : 'evening';

  // Day number
  var dayNumber = 1;
  var firstEntryDate = cfg['first_entry_date'];
  if (firstEntryDate) {
    var first  = new Date(firstEntryDate);
    var msDay  = 24 * 60 * 60 * 1000;
    dayNumber  = Math.floor((now.getTime() - first.getTime()) / msDay) + 1;
    if (dayNumber < 1) dayNumber = 1;
  }

  // Streak
  var streak = calculateStreak(ss);

  // Total sessions
  var checkInSheet = ss.getSheetByName('CheckIns');
  var totalSessions = 0;
  if (checkInSheet) {
    var ciRows = checkInSheet.getDataRange().getValues().slice(1);
    totalSessions = ciRows.filter(function(r) { return r[0]; }).length;
  }

  // Has entries today
  var hasEntriesToday = false;
  if (checkInSheet) {
    var ciRows2 = checkInSheet.getDataRange().getValues().slice(1);
    hasEntriesToday = ciRows2.some(function(r) { return r[1] === todayStr; });
  }

  // Question selection
  var lastCatsRaw = cfg['last_categories'] || '';
  var lastCategories = lastCatsRaw ? lastCatsRaw.split(',') : [];
  var depth = dayNumber <= 7 ? 1 : (dayNumber <= 30 ? 2 : 3);
  var questions = selectQuestions(dayNumber, sessionType, lastCategories, depth);

  // Reflection question for day 7+
  if (dayNumber > 7) {
    var reflection = buildReflectionQuestion(ss, todayStr);
    if (reflection) {
      questions[4] = reflection; // replace slot 5
    }
  }

  // Recent moods (last 14 days)
  var recentMoods = getRecentMoods(checkInSheet, 14);

  return {
    questions:       questions,
    stats: {
      dayNumber:     dayNumber,
      streak:        streak,
      totalSessions: totalSessions
    },
    sessionType:     sessionType,
    hasEntriesToday: hasEntriesToday,
    recentMoods:     recentMoods
  };
}

// ============================================================
// QUESTION ENGINE
// ============================================================

function selectQuestions(dayNumber, sessionType, lastCategories, depth) {
  // Seeded pseudo-random using day number
  var seed = dayNumber * 9301 + 49297;

  // Filter categories — avoid repeating last day's categories
  var available = ALL_CATEGORIES.filter(function(c) {
    return lastCategories.indexOf(c) === -1;
  });

  // If we filtered too aggressively (shouldn't happen with 10 cats), fall back
  if (available.length < 5) available = ALL_CATEGORIES.slice();

  // Select 5 categories with seeded shuffle
  var cats = seededShuffle(available, seed).slice(0, 5);

  var selected = [];
  cats.forEach(function(cat, idx) {
    var pool = QUESTIONS.filter(function(q) {
      return q.category === cat &&
             q.depth <= depth &&
             (q.sessionType === 'both' || q.sessionType === sessionType);
    });

    if (pool.length === 0) {
      pool = QUESTIONS.filter(function(q) { return q.category === cat; });
    }

    // Pick from pool using seeded index
    var pick = pool[(seed * (idx + 7) + 13 * dayNumber) % pool.length];
    selected.push({
      id:       pick.id,
      category: pick.category,
      question: pick.text,
      depth:    pick.depth
    });
  });

  return selected;
}

function seededShuffle(arr, seed) {
  var a = arr.slice();
  var s = seed;
  for (var i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    var j = Math.abs(s) % (i + 1);
    var tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

function buildReflectionQuestion(ss, todayStr) {
  var journalSheet = ss.getSheetByName('Journal');
  if (!journalSheet) return null;

  var rows = journalSheet.getDataRange().getValues().slice(1)
    .filter(function(r) { return r[0] && r[4] && r[6]; });

  if (rows.length === 0) return null;

  // Find entries from 3-14 days ago
  var today = new Date(todayStr);
  var pastEntries = rows.filter(function(r) {
    var d    = new Date(r[1]);
    var diff = Math.floor((today - d) / (24 * 60 * 60 * 1000));
    return diff >= 3 && diff <= 14;
  });

  if (pastEntries.length === 0) return null;

  var entry  = pastEntries[Math.floor(Math.random() * pastEntries.length)];
  var date   = entry[1];
  var answer = String(entry[6]);
  var excerpt = answer.length > 80 ? answer.substring(0, 80) + '...' : answer;

  return {
    id:         'reflection_dynamic',
    category:   'REFLECTION',
    question:   'On ' + date + ' you wrote: "' + excerpt + '". How has your perspective on this changed?',
    depth:      2,
    reflection: excerpt
  };
}

// ============================================================
// SAVE ENTRY HANDLER
// ============================================================

function handleSaveEntry(body) {
  setupSheets();

  var ss = SpreadsheetApp.openById(SHEET_ID);
  var now = new Date();
  var ts  = now.toISOString();
  var date = body.date || formatDate(now);
  var sessionType = body.sessionType || (now.getHours() < 14 ? 'morning' : 'evening');
  var checkin  = body.checkin  || {};
  var answers  = body.answers  || [];

  // Save CheckIn
  var ciSheet = ss.getSheetByName('CheckIns');
  ciSheet.appendRow([
    ts,
    date,
    sessionType,
    checkin.mood          || '',
    checkin.energy        || '',
    checkin.clarity       || '',
    checkin.sleepQuality  || '',
    checkin.feeling       || ''
  ]);

  // Save answers
  var jSheet = ss.getSheetByName('Journal');
  answers.forEach(function(a) {
    jSheet.appendRow([
      ts,
      date,
      sessionType,
      a.questionId || '',
      a.category   || '',
      a.question   || '',
      a.answer     || ''
    ]);
  });

  // Update config
  var cfg = getConfig();

  // first_entry_date
  if (!cfg['first_entry_date']) {
    setConfigValue('first_entry_date', date);
  }

  // total_sessions
  var total = (parseInt(cfg['total_sessions']) || 0) + 1;
  setConfigValue('total_sessions', total);

  // streak
  var streak = calculateStreak(ss);
  setConfigValue('streak', streak);

  // last_categories
  var usedCats = answers.map(function(a) { return a.category; }).filter(Boolean);
  var uniqueCats = usedCats.filter(function(v, i, arr) { return arr.indexOf(v) === i; });
  setConfigValue('last_categories', uniqueCats.join(','));

  // day number
  var firstDate = cfg['first_entry_date'] || date;
  var dayNumber = Math.floor((new Date(date) - new Date(firstDate)) / (24 * 60 * 60 * 1000)) + 1;

  return {
    success: true,
    stats: {
      streak:        streak,
      totalSessions: total,
      dayNumber:     dayNumber
    }
  };
}

// ============================================================
// HISTORY HANDLER
// ============================================================

function handleGetHistory(limit, offset) {
  var ss = SpreadsheetApp.openById(SHEET_ID);

  var ciSheet  = ss.getSheetByName('CheckIns');
  var jSheet   = ss.getSheetByName('Journal');

  if (!ciSheet || !jSheet) return { entries: [], total: 0 };

  var ciRows = ciSheet.getDataRange().getValues().slice(1)
    .filter(function(r) { return r[0]; });
  var jRows  = jSheet.getDataRange().getValues().slice(1)
    .filter(function(r) { return r[0]; });

  // Group by date+sessionType
  var grouped = {};
  ciRows.forEach(function(r) {
    var key = r[1] + '__' + r[2];
    grouped[key] = {
      date:        r[1],
      sessionType: r[2],
      checkin: {
        mood:         r[3],
        energy:       r[4],
        clarity:      r[5],
        sleepQuality: r[6],
        feeling:      r[7]
      },
      answers: []
    };
  });

  jRows.forEach(function(r) {
    var key = r[1] + '__' + r[2];
    if (grouped[key]) {
      grouped[key].answers.push({
        questionId: r[3],
        category:   r[4],
        question:   r[5],
        answer:     r[6]
      });
    }
  });

  var allEntries = Object.values(grouped).sort(function(a, b) {
    return new Date(b.date) - new Date(a.date);
  });

  var total   = allEntries.length;
  var sliced  = allEntries.slice(offset, offset + limit);

  return { entries: sliced, total: total };
}

// ============================================================
// INSIGHTS HANDLER
// ============================================================

function handleGetInsights() {
  var ss = SpreadsheetApp.openById(SHEET_ID);

  var ciSheet = ss.getSheetByName('CheckIns');
  var jSheet  = ss.getSheetByName('Journal');

  if (!ciSheet || !jSheet) {
    return {
      moodTrend: [], topThemes: [], patterns: [],
      growthAreas: [], totalEntries: 0, longestStreak: 0,
      averageMood: 0, averageEnergy: 0
    };
  }

  var ciRows = ciSheet.getDataRange().getValues().slice(1).filter(function(r) { return r[0]; });
  var jRows  = jSheet.getDataRange().getValues().slice(1).filter(function(r) { return r[0]; });

  // Mood trend (last 30 days)
  var moodTrend = ciRows
    .sort(function(a, b) { return new Date(a[1]) - new Date(b[1]); })
    .slice(-30)
    .map(function(r) {
      return {
        date:    r[1],
        mood:    parseFloat(r[3]) || 0,
        energy:  parseFloat(r[4]) || 0,
        clarity: parseFloat(r[5]) || 0
      };
    });

  // Averages
  var validMoods = ciRows.map(function(r) { return parseFloat(r[3]); }).filter(function(v) { return !isNaN(v); });
  var validEnergy = ciRows.map(function(r) { return parseFloat(r[4]); }).filter(function(v) { return !isNaN(v); });
  var averageMood   = validMoods.length   ? round2(avg(validMoods))   : 0;
  var averageEnergy = validEnergy.length  ? round2(avg(validEnergy))  : 0;

  // Theme extraction
  var allText = jRows.map(function(r) { return String(r[6] || ''); }).join(' ');
  var topThemes = extractThemes(allText, 30);

  // Patterns
  var patterns = detectPatterns(ciRows, jRows);

  // Growth areas
  var growthAreas = detectGrowthAreas(ciRows, jRows);

  // Longest streak
  var longestStreak = calculateLongestStreak(ciRows);

  return {
    moodTrend:     moodTrend,
    topThemes:     topThemes,
    patterns:      patterns,
    growthAreas:   growthAreas,
    totalEntries:  ciRows.length,
    longestStreak: longestStreak,
    averageMood:   averageMood,
    averageEnergy: averageEnergy
  };
}

// ============================================================
// PROFILE HANDLER
// ============================================================

function handleGetProfile() {
  var ss = SpreadsheetApp.openById(SHEET_ID);

  var ciSheet = ss.getSheetByName('CheckIns');
  var jSheet  = ss.getSheetByName('Journal');

  if (!ciSheet || !jSheet) return buildEmptyProfile();

  var ciRows = ciSheet.getDataRange().getValues().slice(1).filter(function(r) { return r[0]; });
  var jRows  = jSheet.getDataRange().getValues().slice(1).filter(function(r) { return r[0]; });

  if (jRows.length === 0) return buildEmptyProfile();

  // Category distribution
  var catCounts = {};
  var catLengths = {};
  jRows.forEach(function(r) {
    var cat    = r[4] || 'UNKNOWN';
    var answer = String(r[6] || '');
    catCounts[cat]  = (catCounts[cat]  || 0) + 1;
    catLengths[cat] = (catLengths[cat] || 0) + answer.length;
  });

  var sorted = Object.keys(catCounts).sort(function(a, b) { return catCounts[b] - catCounts[a]; });
  var strongCategories    = sorted.slice(0, 3);
  var explorationAreas    = ALL_CATEGORIES.filter(function(c) { return (catCounts[c] || 0) === 0; });

  // Dominant themes
  var allText = jRows.map(function(r) { return String(r[6] || ''); }).join(' ');
  var themes  = extractThemes(allText, 10);
  var dominantThemes = themes.map(function(t) { return t.word; });

  // Emotional range
  var moods    = ciRows.map(function(r) { return parseFloat(r[3]); }).filter(function(v) { return !isNaN(v); });
  var energies = ciRows.map(function(r) { return parseFloat(r[4]); }).filter(function(v) { return !isNaN(v); });
  var clarities = ciRows.map(function(r) { return parseFloat(r[5]); }).filter(function(v) { return !isNaN(v); });

  var emotionalRange = {
    mood:    { avg: round2(avg(moods)),    min: Math.min.apply(null, moods)    || 0, max: Math.max.apply(null, moods)    || 0 },
    energy:  { avg: round2(avg(energies)), min: Math.min.apply(null, energies) || 0, max: Math.max.apply(null, energies) || 0 },
    clarity: { avg: round2(avg(clarities)),min: Math.min.apply(null, clarities)|| 0, max: Math.max.apply(null, clarities)|| 0 }
  };

  // Growth trajectory — compare mood averages first-third vs last-third of entries
  var growthTrajectory = [];
  if (ciRows.length >= 6) {
    var sorted2 = ciRows.slice().sort(function(a, b) { return new Date(a[1]) - new Date(b[1]); });
    var third    = Math.floor(sorted2.length / 3);
    var early    = sorted2.slice(0, third);
    var recent   = sorted2.slice(-third);
    var earlyMood  = avg(early.map(function(r)  { return parseFloat(r[3]) || 0; }));
    var recentMood = avg(recent.map(function(r) { return parseFloat(r[3]) || 0; }));
    var direction  = recentMood >= earlyMood ? 'upward' : 'downward';
    growthTrajectory.push({
      metric:    'mood',
      direction: direction,
      earlyAvg:  round2(earlyMood),
      recentAvg: round2(recentMood),
      change:    round2(recentMood - earlyMood)
    });
  }

  return {
    dominantThemes:   dominantThemes,
    emotionalRange:   emotionalRange,
    growthTrajectory: growthTrajectory,
    strongCategories: strongCategories,
    explorationAreas: explorationAreas,
    categoryActivity: catCounts
  };
}

function buildEmptyProfile() {
  return {
    dominantThemes:   [],
    emotionalRange:   {},
    growthTrajectory: [],
    strongCategories: [],
    explorationAreas: ALL_CATEGORIES,
    categoryActivity: {}
  };
}

// ============================================================
// AI ANALYSIS HANDLER
// ============================================================

function handleAnalyzeWithAI(body) {
  // Check Script Properties first, then Config sheet as fallback
  var apiKey = '';
  try {
    apiKey = PropertiesService.getScriptProperties().getProperty('OPENAI_API_KEY') || '';
  } catch (e) {}
  if (!apiKey) {
    var cfg = getConfig();
    apiKey = cfg['ai_api_key'] || '';
  }

  if (!apiKey) {
    return ruleBasedAnalysis();
  }

  // Pull last 30 journal entries
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var jSheet = ss.getSheetByName('Journal');
  var ciSheet = ss.getSheetByName('CheckIns');
  var jRows = [];
  var ciRows = [];
  if (jSheet) {
    jRows = jSheet.getDataRange().getValues().slice(1)
      .filter(function(r) { return r[6]; })
      .slice(-30);
  }
  if (ciSheet) {
    ciRows = ciSheet.getDataRange().getValues().slice(1)
      .filter(function(r) { return r[0]; })
      .slice(-30);
  }

  var journalContext = jRows.map(function(r) {
    return '[' + r[1] + '] (' + r[4] + ') Q: ' + r[5] + '\nA: ' + r[6];
  }).join('\n\n');

  var moodContext = ciRows.map(function(r) {
    return '[' + r[1] + '] Mood: ' + r[3] + '/10, Energy: ' + r[4] + '/10, Clarity: ' + r[5] + '/10, Feeling: ' + r[7];
  }).join('\n');

  var systemPrompt = 'You are a compassionate neuroplasticity coach and cognitive behavioral expert. ' +
    'You analyze journal entries to identify thought patterns, emotional trends, cognitive distortions, ' +
    'and growth opportunities. Your tone is warm, insightful, and empowering. ' +
    'Focus on actionable neuroplasticity-based insights.';

  var userPrompt = 'Analyze my recent journal entries and mood data. Provide:\n' +
    '1. Key emotional patterns you observe\n' +
    '2. Thought patterns or cognitive habits (positive and areas for growth)\n' +
    '3. How my awareness/clarity has evolved\n' +
    '4. One specific neuroplasticity-based recommendation\n\n' +
    'Keep it personal, insightful, and 3-4 paragraphs.\n\n' +
    '--- MOOD DATA ---\n' + moodContext + '\n\n--- JOURNAL ENTRIES ---\n' + journalContext;

  try {
    var url = 'https://api.openai.com/v1/chat/completions';
    var payload = {
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 800,
      temperature: 0.7
    };
    var options = {
      method:      'post',
      contentType: 'application/json',
      headers:     { 'Authorization': 'Bearer ' + apiKey },
      payload:     JSON.stringify(payload),
      muteHttpExceptions: true
    };
    var res  = UrlFetchApp.fetch(url, options);
    var json = JSON.parse(res.getContentText());

    if (json.error) {
      Logger.log('OpenAI error: ' + JSON.stringify(json.error));
      return ruleBasedAnalysis();
    }

    var text = json.choices[0].message.content || '';
    return { analysis: text, source: 'openai' };
  } catch (err) {
    Logger.log('AI analysis error: ' + err.toString());
    return ruleBasedAnalysis();
  }
}

// Helper: Set OpenAI API key in Script Properties (run once manually)
function setOpenAIKey() {
  PropertiesService.getScriptProperties().setProperty('OPENAI_API_KEY', 'YOUR_KEY_HERE');
}

function ruleBasedAnalysis() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var ciSheet = ss.getSheetByName('CheckIns');
  var rows = ciSheet ? ciSheet.getDataRange().getValues().slice(1).filter(function(r) { return r[0]; }) : [];

  if (rows.length === 0) {
    return { analysis: 'Not enough entries yet. Keep journaling to unlock insights.', source: 'rule-based' };
  }

  var moods    = rows.map(function(r) { return parseFloat(r[3]); }).filter(function(v) { return !isNaN(v) && v > 0; });
  var energies = rows.map(function(r) { return parseFloat(r[4]); }).filter(function(v) { return !isNaN(v) && v > 0; });
  var avgMood   = round2(avg(moods));
  var avgEnergy = round2(avg(energies));

  var moodLabel   = avgMood   >= 7 ? 'high' : (avgMood   >= 5 ? 'moderate' : 'low');
  var energyLabel = avgEnergy >= 7 ? 'high' : (avgEnergy >= 5 ? 'moderate' : 'low');

  var text = 'Based on your ' + rows.length + ' journal sessions, your average mood has been ' +
    moodLabel + ' (' + avgMood + '/10) and your energy levels ' + energyLabel +
    ' (' + avgEnergy + '/10). Continue journaling to unlock deeper pattern analysis. ' +
    'Connecting an AI API key in settings will enable personalized narrative insights.';

  return { analysis: text, source: 'rule-based' };
}

// ============================================================
// ANALYTICS HELPERS
// ============================================================

function extractThemes(text, topN) {
  var words = text.toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(function(w) {
      return w.length > 3 && !STOP_WORDS.has(w);
    });

  var freq = {};
  words.forEach(function(w) { freq[w] = (freq[w] || 0) + 1; });

  return Object.keys(freq)
    .sort(function(a, b) { return freq[b] - freq[a]; })
    .slice(0, topN)
    .map(function(w) { return { word: w, count: freq[w] }; });
}

function detectPatterns(ciRows, jRows) {
  var patterns = [];

  if (ciRows.length < 5) return patterns;

  // 1. Mood trend (7-day)
  var last7 = ciRows
    .sort(function(a, b) { return new Date(a[1]) - new Date(b[1]); })
    .slice(-7)
    .map(function(r) { return parseFloat(r[3]) || 0; });

  if (last7.length >= 3) {
    var trendVal = last7[last7.length - 1] - last7[0];
    if (Math.abs(trendVal) >= 1) {
      var dir = trendVal > 0 ? 'improving' : 'declining';
      patterns.push({
        type:        'mood_trend',
        description: 'Your mood has been ' + dir + ' over the last 7 entries.',
        confidence:  0.8
      });
    }
  }

  // 2. Morning vs evening mood
  var morningMoods  = ciRows.filter(function(r) { return r[2] === 'morning'; }).map(function(r) { return parseFloat(r[3]) || 0; });
  var eveningMoods  = ciRows.filter(function(r) { return r[2] === 'evening'; }).map(function(r) { return parseFloat(r[3]) || 0; });
  if (morningMoods.length >= 2 && eveningMoods.length >= 2) {
    var morningAvg = avg(morningMoods);
    var eveningAvg = avg(eveningMoods);
    var better     = morningAvg >= eveningAvg ? 'morning' : 'evening';
    patterns.push({
      type:        'time_of_day',
      description: 'Your mood tends to be higher during ' + better + ' entries.',
      confidence:  0.7
    });
  }

  // 3. Category engagement
  var catAnswerCount = {};
  jRows.forEach(function(r) {
    var cat = r[4] || 'UNKNOWN';
    catAnswerCount[cat] = (catAnswerCount[cat] || 0) + 1;
  });
  var topCat = Object.keys(catAnswerCount).sort(function(a, b) { return catAnswerCount[b] - catAnswerCount[a]; })[0];
  if (topCat) {
    patterns.push({
      type:        'category_engagement',
      description: 'You engage most frequently with the ' + topCat.toLowerCase().replace('_', ' ') + ' category.',
      confidence:  0.9
    });
  }

  // 4. Clarity trend
  var clarities = ciRows
    .sort(function(a, b) { return new Date(a[1]) - new Date(b[1]); })
    .slice(-14)
    .map(function(r) { return parseFloat(r[5]) || 0; })
    .filter(function(v) { return v > 0; });

  if (clarities.length >= 5) {
    var earlyClarity  = avg(clarities.slice(0, Math.floor(clarities.length / 2)));
    var recentClarity = avg(clarities.slice(Math.floor(clarities.length / 2)));
    if (recentClarity - earlyClarity >= 0.5) {
      patterns.push({
        type:        'clarity_growth',
        description: 'Your clarity scores have been trending upward over the last 2 weeks.',
        confidence:  0.75
      });
    }
  }

  // 5. Streaks & consistency
  var streak = calculateStreak(SpreadsheetApp.openById(SHEET_ID));
  if (streak >= 5) {
    patterns.push({
      type:        'consistency',
      description: 'You\'re on a ' + streak + '-day streak — strong consistency is building new neural pathways.',
      confidence:  1.0
    });
  }

  return patterns;
}

function detectGrowthAreas(ciRows, jRows) {
  var areas = [];

  ALL_CATEGORIES.forEach(function(cat) {
    var catRows = jRows.filter(function(r) { return r[4] === cat; });
    if (catRows.length === 0) return;

    var sorted   = catRows.sort(function(a, b) { return new Date(a[1]) - new Date(b[1]); });
    var half     = Math.floor(sorted.length / 2);
    var early    = sorted.slice(0, half);
    var recent   = sorted.slice(half);

    var earlyLen  = avg(early.map(function(r)  { return String(r[6] || '').length; }));
    var recentLen = avg(recent.map(function(r) { return String(r[6] || '').length; }));

    var trend    = recentLen > earlyLen ? 'increasing' : (recentLen < earlyLen ? 'decreasing' : 'stable');
    var insight  = trend === 'increasing'
      ? 'You\'re writing more deeply about ' + cat.toLowerCase().replace('_', ' ') + ' — this suggests growing self-awareness in this area.'
      : 'Consistent engagement with ' + cat.toLowerCase().replace('_', ' ') + '.';

    areas.push({
      category: cat,
      trend:    trend,
      insight:  insight,
      entries:  catRows.length
    });
  });

  return areas.sort(function(a, b) { return b.entries - a.entries; });
}

function getRecentMoods(ciSheet, days) {
  if (!ciSheet) return [];

  var now   = new Date();
  var rows  = ciSheet.getDataRange().getValues().slice(1).filter(function(r) { return r[0]; });

  return rows
    .filter(function(r) {
      var d    = new Date(r[1]);
      var diff = Math.floor((now - d) / (24 * 60 * 60 * 1000));
      return diff <= days;
    })
    .map(function(r) {
      return { date: r[1], mood: parseFloat(r[3]) || 0, energy: parseFloat(r[4]) || 0 };
    })
    .sort(function(a, b) { return new Date(a.date) - new Date(b.date) });
}

// ============================================================
// STREAK CALCULATION
// ============================================================

function calculateStreak(ss) {
  var ciSheet = ss.getSheetByName('CheckIns');
  if (!ciSheet) return 0;

  var rows = ciSheet.getDataRange().getValues().slice(1).filter(function(r) { return r[0] && r[1]; });
  if (rows.length === 0) return 0;

  var uniqueDates = [];
  var seen = {};
  rows.forEach(function(r) {
    var d = r[1];
    if (!seen[d]) { seen[d] = true; uniqueDates.push(d); }
  });

  uniqueDates.sort(function(a, b) { return new Date(b) - new Date(a); }); // newest first

  var streak  = 0;
  var msDay   = 24 * 60 * 60 * 1000;
  var current = new Date(formatDate(new Date()));

  for (var i = 0; i < uniqueDates.length; i++) {
    var d    = new Date(uniqueDates[i]);
    var diff = Math.round((current - d) / msDay);
    if (diff === i) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

function calculateLongestStreak(ciRows) {
  if (ciRows.length === 0) return 0;

  var seen = {};
  ciRows.forEach(function(r) { if (r[1]) seen[r[1]] = true; });

  var dates = Object.keys(seen).sort(function(a, b) { return new Date(a) - new Date(b); });
  if (dates.length === 0) return 0;

  var msDay   = 24 * 60 * 60 * 1000;
  var longest = 1;
  var current = 1;

  for (var i = 1; i < dates.length; i++) {
    var diff = Math.round((new Date(dates[i]) - new Date(dates[i - 1])) / msDay);
    if (diff === 1) {
      current++;
      if (current > longest) longest = current;
    } else {
      current = 1;
    }
  }

  return longest;
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

function formatDate(d) {
  var year  = d.getFullYear();
  var month = String(d.getMonth() + 1).padStart(2, '0');
  var day   = String(d.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

function avg(arr) {
  if (!arr || arr.length === 0) return 0;
  return arr.reduce(function(a, b) { return a + b; }, 0) / arr.length;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}
