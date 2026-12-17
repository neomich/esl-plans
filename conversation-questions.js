// ============================================================
//  CONVERSATION QUESTIONS  — data for /questions/<slug>
// ============================================================
//  Each entry becomes one static page: a free, no-signup list of
//  discussion questions for adult learners, linked to the real
//  lessons on that topic. These pages target the biggest free-intent
//  query family in the niche ("ESL conversation questions about X").
//
//  Rules:
//   - 10 questions per group, 4 groups per page (40 total)
//   - never yes/no-only; every question should force an opinion,
//     a story or a comparison
//   - B1-C1 friendly: no idioms that need explaining, no culture
//     references that only one country would get
//   - keep "topic" equal to a key in topicLabels in generate-lessons.js
// ============================================================

const conversationQuestions = [

    {
        slug: 'psychology',
        topic: 'psychology',
        title: 'ESL Conversation Questions About Psychology',
        heading: 'ESL Conversation Questions About Psychology',
        intro: 'Forty questions about fear, habits, personality and memory — the kind of psychology that adults argue about over coffee. No theory, no jargon, just things people have opinions about.',
        meta: '40 free ESL conversation questions about psychology: fear, habits, personality and memory. For B1-C1 adults. No signup, no download.',
        groups: [
            {
                heading: 'Fears and anxiety',
                items: [
                    'What is the strangest thing you have ever been afraid of?',
                    'Do you think fear is ever useful? When has fear protected you?',
                    'Why do some people enjoy horror films and others cannot watch them?',
                    'What do you do when you cannot sleep because you are worrying?',
                    'Is anxiety talked about more openly now than when you were a child?',
                    'Would you rather be fearless or cautious for the rest of your life?',
                    'What is something you were afraid of as a child that seems funny to you now?',
                    'Do you think people are born with fears or learn them from their families?',
                    'What is the difference between a fear and a phobia?',
                    'If you could remove one fear from your life, which would it be, and what would you do first?'
                ]
            },
            {
                heading: 'Habits and willpower',
                items: [
                    'What habit did you try to break, and how long did you last?',
                    'Why is it easy to start something in January and impossible by March?',
                    'Do you trust people who say they have no bad habits?',
                    'What small habit has improved your life more than any big decision?',
                    'Does willpower actually exist, or is it just a good night\u2019s sleep?',
                    'What would you do differently if you had unlimited discipline for one month?',
                    'What is one habit you are secretly proud of?',
                    'Do you behave differently when other people are watching?',
                    'Why do people pay for gym memberships and then never go?',
                    'What is the smallest change that would make your daily routine better?'
                ]
            },
            {
                heading: 'Personality and self-image',
                items: [
                    'How different is the person you are at work from the person you are at home?',
                    'Do personality tests tell you anything true, or are they just flattering?',
                    'What do people usually get wrong about you when they first meet you?',
                    'Can people genuinely change, or do they only get better at hiding?',
                    'Which compliment do you find hardest to accept?',
                    'If a friend described you in three words, what would you hope they were?',
                    'Are you a different person in English than in your first language?',
                    'What would your teenage self think of the person you are today?',
                    'Do you think people can tell what you are like from your social media profile?',
                    'What is one thing about yourself that you have learned to accept?'
                ]
            },
            {
                heading: 'Memory and perception',
                items: [
                    'What is your earliest memory, and how much of it do you trust?',
                    'Why do we remember embarrassing moments so much better than happy ones?',
                    'Have you ever completely changed your mind about a person? What happened?',
                    'Do you think two people can remember the same event correctly but differently?',
                    'What do you deliberately choose not to remember?',
                    'If you could delete one memory, would you?',
                    'Do you remember events differently from the people who were there with you?',
                    'Why do songs bring back memories more strongly than photos?',
                    'What is something everyone remembers the same way, but you remember differently?',
                    'If you could remember one day from your life perfectly, which day would you choose?'
                ]
            }
        ]
    },

    {
        slug: 'society',
        topic: 'society',
        title: 'ESL Conversation Questions About Society',
        heading: 'ESL Conversation Questions About Society',
        intro: 'Class, manners, generations and belonging — questions that split a room in half within thirty seconds. Useful for B1-C1 groups who are bored of safe topics.',
        meta: '40 free ESL conversation questions about society: class, manners, generations and belonging. For B1-C1 adult learners. No signup needed.',
        groups: [
            {
                heading: 'Status and class',
                items: [
                    'Can you tell someone\u2019s social class from the way they speak?',
                    'Is it rude to ask what someone does for a living?',
                    'Does money buy respect in your country, or does something else?',
                    'What is the most obvious sign that someone grew up wealthy?',
                    'Would you rather be respected or liked?',
                    'Is social mobility really possible, or is it a story we tell?',
                    'Do people in your country talk openly about how much they earn?',
                    'Is it possible to be rich and still be looked down on?',
                    'What job sounds impressive but is not respected in real life?',
                    'How much does where someone went to school matter in your country?'
                ]
            },
            {
                heading: 'Rules and rudeness',
                items: [
                    'What behaviour is normal in your country but rude somewhere else?',
                    'Where is the line between being direct and being rude?',
                    'Do people follow rules because they agree with them or because they are watched?',
                    'What rule in your country would you abolish tomorrow?',
                    'Is it ever acceptable to lie to be polite?',
                    'What is the rudest thing a stranger has done to you?',
                    'Should people always say what they think, even if it hurts?',
                    'What is something that used to be rude and is now completely normal?',
                    'Do you think it is rude to be late, or is it just realistic?',
                    'What behaviour from a stranger would you never forgive?'
                ]
            },
            {
                heading: 'Generations',
                items: [
                    'Which generation had it hardest, and why?',
                    'What does the older generation misunderstand about yours?',
                    'What do younger people get wrong about being older?',
                    'Do you feel your age, or does the number surprise you?',
                    'What did you believe at twenty that you find ridiculous now?',
                    'Which generational complaint is actually justified?',
                    'What did your generation invent that will make you look old one day?',
                    'Is there anything your parents\u2019 generation did better than yours?',
                    'What advice do older people give that is still useful?',
                    'Why do older and younger people disagree about the same values?'
                ]
            },
            {
                heading: 'Belonging and outsiders',
                items: [
                    'What makes someone an outsider in a group?',
                    'Have you ever been the only foreigner in a room? How did it feel?',
                    'Do people need a community, or can they be happy alone?',
                    'What is the difference between being lonely and being alone?',
                    'Which group do you belong to that you never chose?',
                    'Would you rather fit in completely or stand out slightly?',
                    'Where do you feel most like yourself, and what makes it feel that way?',
                    'Is it harder to join an established group or to leave one?',
                    'What makes someone popular in a group they just joined?',
                    'Would you rather be the most interesting person in a group or the most useful?'
                ]
            }
        ]
    },

    {
        slug: 'technology',
        topic: 'technology',
        title: 'ESL Conversation Questions About Technology',
        heading: 'ESL Conversation Questions About Technology',
        intro: 'Phones, AI, privacy and the strange things we now do without thinking. These questions work for B1 and above, and they never run dry.',
        meta: '40 free ESL conversation questions about technology: phones, AI, privacy and attention. For B1-C1 adults. No signup, no download.',
        groups: [
            {
                heading: 'Phones and attention',
                items: [
                    'How many times a day do you check your phone without deciding to?',
                    'What was the last thing you did that used to require a phone but no longer does?',
                    'Do you feel anxious when your battery is below twenty percent?',
                    'Should children be allowed smartphones before secondary school?',
                    'What do you miss about life before smartphones?',
                    'If you had to delete every app except three, which three survive?',
                    'What do you do when you have five minutes with nothing to do?',
                    'Is it rude to check your phone while having dinner with friends?',
                    'What would happen to your evening if you left your phone in another room?',
                    'Do you trust yourself to focus without a phone telling you to?'
                ]
            },
            {
                heading: 'Artificial intelligence',
                items: [
                    'Have you used AI for something you would be embarrassed to admit?',
                    'Would you trust an AI doctor more than a tired human one?',
                    'What job do you think AI will never do well?',
                    'If your boss replaced you with AI, would you be angry or impressed?',
                    'Should AI-generated content be labelled? Would you notice anyway?',
                    'What would you ask an AI if it could answer only one question honestly?',
                    'Should students be allowed to use AI for their homework? Why or why not?',
                    'What is a job that would become worse if AI took part of it?',
                    'Would you have an AI friend? What would you talk about?',
                    'What would make you refuse to use a technology that everyone else uses?'
                ]
            },
            {
                heading: 'Privacy',
                items: [
                    'What do you accept without reading, and why?',
                    'Is privacy already dead, or do we just not care enough?',
                    'Would you trade your data for a genuinely better service?',
                    'What would you refuse to share, even for money?',
                    'Do you cover your laptop camera? Be honest.',
                    'Who has more information about you, your government or a tech company?',
                    'What is one personal detail you would never put online?',
                    'Does your phone listen to your conversations? What is your evidence?',
                    'Should companies ask before selling your data to someone else?',
                    'How much privacy do you actually care about, compared with convenience?'
                ]
            },
            {
                heading: 'Digital life versus real life',
                items: [
                    'Is an online friendship a real friendship?',
                    'What did the internet make better about your life?',
                    'What did it quietly make worse?',
                    'Would you rather lose your phone for a week or your bank card?',
                    'Are people more honest online or offline?',
                    'What will be normal in ten years that sounds absurd today?',
                    'What platform did you leave, and why?',
                    'Is it possible to be famous online and unhappy offline?',
                    'What is something you only say in a message and never face to face?',
                    'If the internet disappeared for a month, what would you miss most?'
                ]
            }
        ]
    },

    {
        slug: 'work',
        topic: 'work',
        title: 'ESL Conversation Questions About Work',
        heading: 'ESL Conversation Questions About Work',
        intro: 'Careers, bosses, remote work and quitting — the questions adults actually answer honestly. Good for Business English lessons that should not feel like a meeting.',
        meta: '40 free ESL conversation questions about work: careers, bosses, remote work and quitting. For B1-C1 adults and Business English.',
        groups: [
            {
                heading: 'Career choices',
                items: [
                    'How did you end up doing what you do?',
                    'What did you want to be at twelve, and what happened to that plan?',
                    'Would you rather do something boring but secure or something exciting but unstable?',
                    'Is it realistic to love your job?',
                    'What job would you do for free for a year?',
                    'Do you work to live or live to work?',
                    'Is it better to be good at something boring or average at something exciting?',
                    'What was your first job, and what did it teach you?',
                    'Should young people take any job they can find, or wait for the right one?',
                    'What job in your country is underestimated in pay and respect?'
                ]
            },
            {
                heading: 'Bosses and colleagues',
                items: [
                    'What makes a manager worth respecting?',
                    'Have you ever had a boss you genuinely liked? What did they do differently?',
                    'Is it possible to be friends with your boss?',
                    'What office behaviour should be illegal but is not?',
                    'How do you deal with a colleague who talks too much?',
                    'Would you rather work with someone brilliant and unpleasant, or average and kind?',
                    'What should a good boss do when a team is under pressure?',
                    'Is it ever acceptable to tell a colleague they are wrong in front of others?',
                    'What kind of colleague makes a job easier just by being there?',
                    'Would you rather work for a friend or hire a friend?'
                ]
            },
            {
                heading: 'Remote work',
                items: [
                    'Are you more productive at home or in an office?',
                    'What do you actually miss about the office?',
                    'Should employers be allowed to track remote workers?',
                    'Is working from home better for families, or just better for some families?',
                    'What is the ideal number of days in the office?',
                    'Would you take a pay cut to work remotely forever?',
                    'Should companies pay remote workers the same as office workers in the same city?',
                    'What is the best excuse you have heard for a late video call?',
                    'Is remote work better for introverts or extroverts? What about you?',
                    'If you could work from anywhere, where would you choose, and what would you lose?'
                ]
            },
            {
                heading: 'Quitting and ambition',
                items: [
                    'What would make you quit a job with no backup plan?',
                    'Is job-hopping smart or suspicious?',
                    'What does ambition look like when nobody is watching?',
                    'Have you ever been relieved to be rejected?',
                    'What is the most useful thing you learned from a job you hated?',
                    'If money were solved, what would you do with your working hours?',
                    'Have you ever been glad a job interview went badly?',
                    'Is loyalty to an employer worth anything today?',
                    'What is the difference between ambition and wanting more money?',
                    'What would make a job worth staying in for ten years?'
                ]
            }
        ]
    },

    {
        slug: 'life',
        topic: 'life',
        title: 'ESL Conversation Questions About Relationships',
        heading: 'ESL Conversation Questions About Relationships',
        intro: 'Friendship, family, dating and long-term love — 40 questions that get past "do you have a big family?" and into something people actually want to talk about.',
        meta: '40 free ESL conversation questions about relationships: friendship, family, dating and long-term love. For B1-C1 adults. No signup.',
        groups: [
            {
                heading: 'Friendships',
                items: [
                    'How many real friends do you have, honestly?',
                    'What is the difference between a friend and a good acquaintance?',
                    'Can men and women be close friends without complications?',
                    'What would make you end a friendship you have had for years?',
                    'Do friendships need effort, or do the real ones survive neglect?',
                    'Who is the person you would call at three in the morning?',
                    'Is it harder to make friends as an adult or as a child?',
                    'Have you ever had a friend you were unfair to? What happened?',
                    'Should you stay friends with someone who let you down once?',
                    'What makes an apology from a friend believable?'
                ]
            },
            {
                heading: 'Family',
                items: [
                    'What is the most useful thing your parents taught you by accident?',
                    'Do you become more like your parents as you get older?',
                    'Is it possible to be too close to your family?',
                    'Who in your family do you understand better now than five years ago?',
                    'Should adult children live with their parents longer?',
                    'What family tradition would you keep, and what would you quietly drop?',
                    'What is the best thing about having siblings, or not having them?',
                    'Should parents treat their children equally, or differently?',
                    'Who is the person in your family you go to when something goes wrong?',
                    'What is an argument your family has every year, and why does it repeat?'
                ]
            },
            {
                heading: 'Dating',
                items: [
                    'What is the most important quality in a partner?',
                    'Have dating apps made people more or less honest?',
                    'What is a deal-breaker that others find unreasonable?',
                    'Is it better to be loved or understood?',
                    'Do people date differently at twenty and at forty?',
                    'What is the worst first-date question you have been asked?',
                    'Do you have first-date rules that you always follow, or make up as you go?',
                    'Should people tell the truth about their dating history?',
                    'What makes someone seem more attractive after you get to know them?',
                    'Would you ever ask a friend to find you a partner?'
                ]
            },
            {
                heading: 'Long-term relationships',
                items: [
                    'What kills relationships faster than cheating?',
                    'Is routine the enemy of romance?',
                    'Should couples share money completely?',
                    'What do people misunderstand about arranged marriages?',
                    'Can a relationship survive living in different countries?',
                    'What is the one conversation couples avoid for too long?',
                    'What is the most important promise in a long-term relationship?',
                    'How do you know when a relationship is worth working on?',
                    'Can two people stay happy if they have completely different friends?',
                    'What small habit makes a relationship stronger over time?'
                ]
            }
        ]
    },

    {
        slug: 'travel',
        topic: 'travel',
        title: 'ESL Conversation Questions About Travel',
        heading: 'ESL Conversation Questions About Travel',
        intro: 'Why we travel, how we behave when we do, and what we refuse to admit about being tourists. Forty questions with plenty of storytelling built in.',
        meta: '40 free ESL conversation questions about travel: why we travel, tourists, bad trips and living abroad. For B1-C1 adults. No signup.',
        groups: [
            {
                heading: 'Why we travel',
                items: [
                    'What are you actually looking for when you travel?',
                    'Do you travel to rest, to learn, or to take photos?',
                    'Is travel a hobby, an escape or a status symbol?',
                    'What is the cheapest trip that changed you?',
                    'Would you rather travel alone, with a partner or with friends?',
                    'How many countries have you been to, and does that number matter?',
                    'What was the first place you went to without your family?',
                    'Do people travel more to show where they have been or to see something new?',
                    'Would you rather return to a place you loved or try somewhere you have never been?',
                    'What does your country mean to you differently after you have been away?'
                ]
            },
            {
                heading: 'Tourists versus travellers',
                items: [
                    'What is the difference between a tourist and a traveller?',
                    'Is any of us really a traveller any more?',
                    'Is Overtourism a local problem or a traveller\u2019s problem?',
                    'What behaviour abroad should be fined?',
                    'Should you learn the language if you stay a week?',
                    'What place was ruined for you by the other visitors?',
                    'Is there a place in your country that tourists are right to visit?',
                    'Are people more themselves or less themselves when they are on holiday?',
                    'What is the difference between respecting a culture and copying it?',
                    'Should tourists be expected to tip when the locals do not?'
                ]
            },
            {
                heading: 'Bad trips',
                items: [
                    'What is the worst trip you have ever taken?',
                    'Have you ever been seriously lost in another country?',
                    'What food did you regret trusting?',
                    'Do you remember disasters more fondly than perfect trips?',
                    'What would make you cancel a trip two days before?',
                    'Which travel problem is worse: no money, no time or no company?',
                    'What is the funniest thing that went wrong on a trip you took?',
                    'Is it better to plan every day of a trip or leave it open?',
                    'What would you never travel without, even for a weekend?',
                    'Have you ever been disappointed by a place everyone said you would love?'
                ]
            },
            {
                heading: 'Living abroad',
                items: [
                    'Would you rather travel for a year or live abroad for six months?',
                    'What do people underestimate about moving to another country?',
                    'Which country would suit you, and which would defeat you?',
                    'How long does it take to feel at home somewhere?',
                    'When you move abroad, what do you miss that you did not expect?',
                    'Would you move abroad for love?',
                    'Would you raise children in your home country or abroad?',
                    'What is the hardest part of learning a language you only use on the street?',
                    'Do people who live abroad miss their country more after five years or less?',
                    'If you had to live in a new country for a year, what would you pack first?'
                ]
            }
        ]
    },

    {
        slug: 'food',
        topic: 'food',
        title: 'ESL Conversation Questions About Food',
        heading: 'ESL Conversation Questions About Food',
        intro: 'Comfort food, eating habits, restaurants and the things people are quietly judgemental about. Reliable for almost any level above A2.',
        meta: '40 free ESL conversation questions about food: comfort eating, food culture, restaurants and cooking. For A2-C1 adults. No signup.',
        groups: [
            {
                heading: 'Comfort and habits',
                items: [
                    'What food do you eat when you are not OK, and what does it fix?',
                    'What do you eat every week because you were told it is healthy?',
                    'Which food from your childhood tastes different now?',
                    'Do you eat differently at home and alone than you would in front of others?',
                    'What is the most pointless diet you have tried?',
                    'If you had to eat one dish for a month, what would you choose?',
                    'Do you eat breakfast, and does it change how your day goes?',
                    'What is a food you disliked as a child and love now?',
                    'How do your eating habits change when you are on holiday?',
                    'Is it better to eat the same lunch every day or choose something different?'
                ]
            },
            {
                heading: 'Food culture',
                items: [
                    'Which country has the most overrated food?',
                    'What is a normal food in your country that foreigners find shocking?',
                    'Does food belong to a nation, or is that just branding?',
                    'What is the strangest thing you have seen served with tea?',
                    'Should a national dish mean the same thing to everyone who makes it?',
                    'Which food tradition should disappear, and which should spread?',
                    'What food from another country is now a normal part of your life?',
                    'Is it respectful for a restaurant to change a traditional dish?',
                    'What meal brings your family or friends together?',
                    'What is a food that means something special in your culture?'
                ]
            },
            {
                heading: 'Restaurants',
                items: [
                    'What is the right way to complain in a restaurant?',
                    'Is tipping fair to the customer, the waiter or neither?',
                    'Do you trust a restaurant with no reviews?',
                    'What makes a good waiter?',
                    'Would you rather eat somewhere brilliant and crowded or empty and average?',
                    'Have you ever left a restaurant because of the menu?',
                    'What is one restaurant you would recommend to a visitor in your city, and why?',
                    'What makes the service good without being too much?',
                    'Is it acceptable to share someone else\u2019s food without asking?',
                    'Do you enjoy eating alone in a restaurant? Why or why not?'
                ]
            },
            {
                heading: 'Cooking and money',
                items: [
                    'Who in your household actually cooks, and why?',
                    'Is cooking a skill or a hobby?',
                    'Has food become too expensive, or have we become too picky?',
                    'What is worth paying extra for, and what is a waste?',
                    'Would you rather never cook again or never eat out again?',
                    'What dish do you make that would annoy a chef?',
                    'Who taught you to cook, and what was the first thing you made?',
                    'Is a home-cooked meal always better than a restaurant meal, or does it depend on the cook?',
                    'What is one food you always buy ready-made instead of making?',
                    'Would you rather spend money on a great dinner or a weekend away?'
                ]
            }
        ]
    },

    {
        slug: 'media',
        topic: 'media',
        title: 'ESL Conversation Questions About Media',
        heading: 'ESL Conversation Questions About Media',
        intro: 'Fame, news, algorithms and what we actually watch. These questions work for everyone, and everyone answers them differently.',
        meta: '40 free ESL conversation questions about media: fame, news, algorithms and taste. For B1-C1 adult learners. No signup, no download.',
        groups: [
            {
                heading: 'Fame',
                items: [
                    'Would you accept being famous if you had no money from it?',
                    'What do people want when they want to be famous?',
                    'Which celebrity would you be curious to have dinner with?',
                    'Is it fair to criticise someone\u2019s life choices when they chose fame?',
                    'Who is the most famous person in your country, and what is that based on?',
                    'Would you rather be respected by a hundred people or known by a million?',
                    'Have you ever met someone famous, or been close enough to see one?',
                    'Does fame change someone\u2019s personality, or does it show who they always were?',
                    'Should famous people be allowed to keep their families private?',
                    'What is a talent that deserves fame more than it gets?'
                ]
            },
            {
                heading: 'News',
                items: [
                    'How do you find out something important actually happened?',
                    'Do you trust any single news source completely?',
                    'Is the news a service or a business?',
                    'What story do you think is underreported?',
                    'What is the difference between an opinion and a lie?',
                    'Would you pay for news if nothing else worked?',
                    'How often do you need to check the news, and why?',
                    'Should the news tell you what to do or only what happened?',
                    'How do you tell good reporting from a well-written opinion?',
                    'What story do you remember from years ago that still affects you?'
                ]
            },
            {
                heading: 'Feeds and algorithms',
                items: [
                    'What does your feed think you are interested in?',
                    'Have you ever changed something about your life because a feed showed it to you?',
                    'Is it wrong for a platform to decide what you feel like today?',
                    'What content do you consume that you would be embarrassed to explain?',
                    'Are we more divided because of social media, or just louder?',
                    'Should there be a limit on how much of your attention can be sold?',
                    'Have you ever noticed a feed showing you something you mentioned out loud?',
                    'Should platforms show you more of what you disagree with?',
                    'What is one thing you stopped seeing on your feed, and why?',
                    'Is it fair to call attention a currency?'
                ]
            },
            {
                heading: 'Film, music and taste',
                items: [
                    'What film or album will always be part of who you are?',
                    'Is taste in music about a person or about their age?',
                    'Does anything deserve a remake?',
                    'Why do adults care what teenagers listen to?',
                    'What is too popular to be good, in your opinion?',
                    'Would you rather discover something new or revisit something you love?',
                    'What do you still listen to that you were once embarrassed to admit?',
                    'Should music taste be a private thing or a public statement?',
                    'What film, concert or album do you wish you could experience for the first time again?',
                    'Is a musician\u2019s personality important when you judge their music?'
                ]
            }
        ]
    },

    {
        slug: 'art',
        topic: 'art',
        title: 'ESL Conversation Questions About Art',
        heading: 'ESL Conversation Questions About Art',
        intro: 'Paintings, music, museums and taste — 40 questions about the art people love, ignore or secretly do not understand. No art degree needed; opinions are enough.',
        meta: '40 free ESL conversation questions about art: paintings, music, museums, taste and creativity. For B1-C1 adults. No signup, no download.',
        groups: [
            {
                heading: 'Looking at art',
                items: [
                    'What is the first work of art you remember seeing?',
                    'What makes something art instead of just a nice picture?',
                    'Would you rather look at a painting for an hour or watch a film for an hour?',
                    'Do you need to understand a painting to enjoy it?',
                    'What is a famous painting you secretly think is overrated?',
                    'What do you think when a modern artwork is just a white canvas?',
                    'How does seeing a painting in person differ from seeing it online?',
                    'What is the strangest thing you have ever seen called art?',
                    'Can a work of art be ugly and still be good?',
                    'If you could ask any artist one question, who would you ask and what?'
                ]
            },
            {
                heading: 'Museums and galleries',
                items: [
                    'When was the last time you went to a museum or gallery?',
                    'Should museums be free for everyone? Who should pay for them?',
                    'Is a museum supposed to teach you or entertain you?',
                    'Should countries return art that was taken from them long ago?',
                    'What would make you stay longer in a museum?',
                    'Is it ever acceptable to take photos in a gallery?',
                    'What is the worst museum you have visited, and why?',
                    'Would you rather visit a museum alone or with someone who explains everything?',
                    'What exhibit would you like to see if it existed?',
                    'Do you prefer old art, modern art or neither? What is your reason?'
                ]
            },
            {
                heading: 'Music and performance',
                items: [
                    'What kind of art do you enjoy that is not a painting?',
                    'What makes a live performance better than a recording?',
                    'Is it fair that some musicians earn millions and others play for free?',
                    'Can music be separated from the person who made it?',
                    'What is a song that would not exist without a certain place or time?',
                    'Should schools teach children to play an instrument?',
                    'What kind of performance do you find boring?',
                    'Is dancing in front of an audience an art or a sport?',
                    'What is a concert or show you wish you had seen?',
                    'How does your taste in music show who you are?'
                ]
            },
            {
                heading: 'Making art and taste',
                items: [
                    'Do you have a creative hobby? How does it help you?',
                    'Is creativity something you are born with or something you practise?',
                    'What is the difference between a good artist and a famous one?',
                    'Should governments give money to artists? Why or why not?',
                    'What is a piece of art you would spend your own money on?',
                    'Have you ever changed your mind about a piece of art?',
                    'What would you create if you had a whole year free?',
                    'Can anyone be an artist with a phone and an app?',
                    'How do you decide if something is good taste or just expensive?',
                    'What art do you think your grandchildren will find strange?'
                ]
            }
        ]
    },

    {
        slug: 'business',
        topic: 'business',
        title: 'ESL Conversation Questions About Business',
        heading: 'ESL Conversation Questions About Business',
        intro: 'Startups, bosses, money and office politics — 40 questions about the business world that adults actually argue about. No spreadsheets required.',
        meta: '40 free ESL conversation questions about business: startups, bosses, money and office life. For B1-C1 adults and Business English. No signup.',
        groups: [
            {
                heading: 'Startups and risk',
                items: [
                    'Would you rather work for a big company or start your own?',
                    'What is a business idea you think would actually work?',
                    'Why do so many new businesses fail, in your opinion?',
                    'Who is a founder or company you admire?',
                    'What would make you invest money in a friend\u2019s business?',
                    'Is failure an important part of business, or just an excuse?',
                    'What is the difference between a good idea and a good business?',
                    'Would you leave a secure job to join a startup? What would you need first?',
                    'What industry would you never want to work in?',
                    'If you had the money, what business would you open tomorrow?'
                ]
            },
            {
                heading: 'Money and pricing',
                items: [
                    'What makes something worth the price?',
                    'Is it fair for a company to charge more when it becomes popular?',
                    'Do people trust cheap things or expensive things more?',
                    'What is the most overpriced thing people buy every day?',
                    'Should companies be required to show the full price, including fees?',
                    'What is the difference between a discount and a trick?',
                    'When is it acceptable to ask for a lower price?',
                    'What does your spending say about your values?',
                    'How should a small business decide what to pay its workers?',
                    'Is it better to have one best-selling product or many average ones?'
                ]
            },
            {
                heading: 'Bosses and office life',
                items: [
                    'What is a manager\u2019s real job?',
                    'Would you rather have a strict boss or a vague one?',
                    'What does a healthy team look like?',
                    'Is it possible to be honest at work and still succeed?',
                    'What is the biggest waste of time in most offices?',
                    'Should employees be allowed to drink alcohol at work events?',
                    'What makes a meeting worth attending?',
                    'Is working from home better for a company or for the employee?',
                    'How should a workplace handle a popular but lazy colleague?',
                    'What would you change if you ran your own company?'
                ]
            },
            {
                heading: 'Customers and advertising',
                items: [
                    'What advertisement do you still remember after years?',
                    'Is it ethical to advertise to children?',
                    'How do you decide whether to trust a brand?',
                    'What company has lost your trust, and why?',
                    'Are reviews written by real people trustworthy?',
                    'What is the best customer service you have ever received?',
                    'Should companies be punished for hiding bad news about their products?',
                    'What is a product that lives up to the hype?',
                    'Would you rather buy from a small local shop or a big chain?',
                    'What makes you stop buying from a brand for good?'
                ]
            }
        ]
    },

    {
        slug: 'grammar',
        topic: 'grammar',
        title: 'ESL Conversation Questions About Grammar',
        heading: 'ESL Conversation Questions About Grammar',
        intro: 'Tenses, conditionals, word order and the rules you break every day — 40 questions about grammar for adults who want to argue with the textbook, not just fill in gaps.',
        meta: '40 free ESL conversation questions about grammar: tenses, conditionals, mistakes and language change. For B1-C1 adults. No signup, no download.',
        groups: [
            {
                heading: 'Rules and mistakes',
                items: [
                    'Which English grammar rule still annoys you?',
                    'Do people care more about grammar when you write or when you speak?',
                    'What is a grammar mistake you hear native speakers make all the time?',
                    'Should schools teach grammar rules, or is it better to learn by speaking?',
                    'What is the difference between a mistake and a style choice?',
                    'Which is worse: a small grammar error or a rude sentence?',
                    'Is it okay to correct a friend\u2019s English? When?',
                    'What grammar rule in your language does English not have?',
                    'Do you ever get stuck because you are afraid of making a mistake?',
                    'What is one grammar rule you have decided to stop worrying about?'
                ]
            },
            {
                heading: 'Tenses and time',
                items: [
                    'Which English tense do you find most difficult, and why?',
                    'Is the past perfect ever necessary in real conversation?',
                    'Why do English speakers use so many different ways to talk about the future?',
                    'When you speak English, do you think about tenses in your own language first?',
                    'How do you decide between the present perfect and the past simple?',
                    'What is the strangest thing about how English talks about time?',
                    'Do you tell stories in the past mainly with simple past or with other tenses?',
                    'How does your language describe a future plan differently from English?',
                    'Do you use the present continuous for things that annoy you? Give an example.',
                    'Is there a tense you avoid completely? What do you say instead?'
                ]
            },
            {
                heading: 'Words and structure',
                items: [
                    'Do you prefer short sentences or long ones, and why?',
                    'What is the difference between what a sentence means and what it implies?',
                    'What is the most useful phrasal verb you have ever learned?',
                    'Why is English word order easier or harder than in your language?',
                    'Which word do you think is the most overused in English?',
                    'What is a phrase that sounded rude until you understood it?',
                    'Is a sentence ever completely wrong if everyone understands it?',
                    'What is your favourite word in English, and why?',
                    'Do you like the sound of English, or only the way it works?',
                    'What is a prefix or suffix that always confuses you?'
                ]
            },
            {
                heading: 'Language change',
                items: [
                    'Is it fine to say literally when it is not literal, or does it bother you?',
                    'Should new words like selfie be accepted as standard English?',
                    'Is texting, memes and emoji destroying grammar?',
                    'Why do people feel strongly about the Oxford comma?',
                    'What is a word your grandparents used that nobody says now?',
                    'Is slang worth learning if it will be out of date next year?',
                    'Do you think English will change more in the next fifty years?',
                    'What does the word grammar mean to you: a rulebook or how people talk?',
                    'Should English keep its irregular verbs, or even them out?',
                    'Which is more useful for an adult learner: perfect grammar or a bigger vocabulary?'
                ]
            }
        ]
    }

];

module.exports = conversationQuestions;
