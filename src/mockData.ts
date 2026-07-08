import { GameResponse, Scenario, Evaluation } from './types';

export interface MockScenarioData {
  scenario: Scenario;
  evaluation: Evaluation;
}

export const MOCK_SCENARIOS: Record<string, MockScenarioData[]> = {
  airport: [
    {
      scenario: {
        npc_role: "Immigration Officer",
        npc_dialogue: "May I see your passport and boarding pass, please?",
        description: "入国審査官にパスポートと搭乗券を見せるように言われました。「はい、どうぞ」と渡してください。",
        description_en: "The immigration officer asked to see your passport and boarding pass. Hand them over and say, 'Here you go.'",
        target_sentence: "Here you go.",
      },
      evaluation: {
        npc_reaction: "Thank you. What is the purpose of your visit?",
        score: 10,
        explanation: "「Here you go.」は物を渡すときの定番フレーズで、とても自然です。",
        explanation_en: "'Here you go.' is a standard phrase when handing something over, and it sounds very natural.",
        alternative_phrases: [
          { phrase: "Here it is.", nuance: "単数形の場合に使える表現です。", nuance_en: "Useful when handing over a single item." },
          { phrase: "Sure.", nuance: "カジュアルな場面で使えます。", nuance_en: "Can be used in casual situations." }
        ],
        cultural_note: "入国審査では堂々と、はっきりとした声で答えることが大切です。",
        cultural_note_en: "It is important to answer confidently and clearly during immigration."
      }
    },
    {
      scenario: {
        npc_role: "Immigration Officer",
        npc_dialogue: "What is the purpose of your visit?",
        description: "訪問の目的を聞かれました。「観光です」と答えてください。",
        description_en: "You are asked about the purpose of your visit. Reply that you are here for sightseeing.",
        target_sentence: "I am here for sightseeing.",
      },
      evaluation: {
        npc_reaction: "I see. Enjoy your trip.",
        score: 10,
        explanation: "観光目的であることを伝える、最も標準的で間違いのない表現です。",
        explanation_en: "This is the most standard and foolproof way to express that you are visiting for tourism.",
        alternative_phrases: [
          { phrase: "For sightseeing.", nuance: "少しカジュアルですが、通じます。", nuance_en: "A bit casual, but it will be understood." },
          { phrase: "On vacation.", nuance: "休暇で来ていることを強調する表現です。", nuance_en: "Emphasizes that you are on vacation." }
        ],
        cultural_note: "観光目的（sightseeing / vacation）とビジネス目的（business）は明確に区別されます。",
        cultural_note_en: "The purposes of tourism (sightseeing / vacation) and business are strictly distinguished."
      }
    },
    {
      scenario: {
        npc_role: "Customs Officer",
        npc_dialogue: "Do you have anything to declare?",
        description: "税関で申告するものがあるか聞かれました。「申告するものはありません」と答えてください。",
        description_en: "You are asked if you have anything to declare at customs. Answer 'I have nothing to declare.'",
        target_sentence: "I have nothing to declare.",
      },
      evaluation: {
        npc_reaction: "Alright, you are good to go. Have a nice day.",
        score: 10,
        explanation: "税関での定番フレーズです。明確に伝えることが重要です。",
        explanation_en: "This is a classic phrase at customs. It is important to state it clearly.",
        alternative_phrases: [
          { phrase: "Nothing.", nuance: "簡潔な答え方です。", nuance_en: "A concise way to answer." },
          { phrase: "No, I don't.", nuance: "質問に対する直接的な否定の答え方です。", nuance_en: "A direct negative answer to the question." }
        ],
        cultural_note: "食品や多額の現金を持っている場合は、正直に申告する必要があります。",
        cultural_note_en: "If you have food or a large amount of cash, you must declare it honestly."
      }
    },
    {
      scenario: {
        npc_role: "Baggage Claim Staff",
        npc_dialogue: "Can I help you with something?",
        description: "バゲージクレームで荷物が出てきません。「私の荷物がまだ届きません」と伝えてください。",
        description_en: "Your baggage hasn't come out at the baggage claim. Say 'My baggage hasn't arrived yet.'",
        target_sentence: "My baggage hasn't arrived yet.",
      },
      evaluation: {
        npc_reaction: "I'm sorry to hear that. Can I see your baggage claim tag?",
        score: 10,
        explanation: "トラブルを伝える際の標準的な表現です。",
        explanation_en: "A standard expression for reporting a problem.",
        alternative_phrases: [
          { phrase: "I can't find my luggage.", nuance: "自分の荷物が見つからないことを伝える表現です。", nuance_en: "An expression to convey that you cannot find your luggage." },
          { phrase: "My bag is missing.", nuance: "荷物が紛失したかもしれないことを伝える表現です。", nuance_en: "An expression conveying that your bag might be missing." }
        ],
        cultural_note: "トラブル時は慌てず、クレームタグ（手荷物引換証）を用意しておくとスムーズです。",
        cultural_note_en: "When there's a problem, stay calm and have your baggage claim tag ready for a smoother process."
      }
    },
    {
      scenario: {
        npc_role: "Security Officer",
        npc_dialogue: "Please put your bag on the tray.",
        description: "保安検査場でカバンをトレイに置くように言われました。「はい、わかりました」と答えてください。",
        description_en: "At the security checkpoint, you are asked to put your bag on the tray. Answer 'Yes, sure.'",
        target_sentence: "Yes, sure.",
      },
      evaluation: {
        npc_reaction: "Thank you. Please walk through the scanner.",
        score: 10,
        explanation: "指示に対して快く応じる表現です。",
        explanation_en: "An expression to willingly comply with instructions.",
        alternative_phrases: [
          { phrase: "Okay.", nuance: "カジュアルな返事です。", nuance_en: "A casual reply." },
          { phrase: "All right.", nuance: "問題ないことを伝える表現です。", nuance_en: "An expression conveying that there is no problem." }
        ],
        cultural_note: "保安検査場では指示に素早く従うことが求められます。",
        cultural_note_en: "At the security checkpoint, you are expected to follow instructions promptly."
      }
    }
  ],
  hotel: [
    {
      scenario: {
        npc_role: "Receptionist",
        npc_dialogue: "Welcome to the Grand Hotel. How can I help you?",
        description: "ホテルの受付です。「チェックインをお願いします」と伝えてください。",
        description_en: "You are at the hotel reception. Say, 'I would like to check in, please.'",
        target_sentence: "I would like to check in, please.",
      },
      evaluation: {
        npc_reaction: "Certainly. May I have your name?",
        score: 10,
        explanation: "丁寧で自然なチェックインの申し出です。",
        explanation_en: "A polite and natural way to ask to check in.",
        alternative_phrases: [
          { phrase: "Check in, please.", nuance: "シンプルですが、問題なく伝わります。", nuance_en: "Simple, but gets the point across without issues." }
        ],
        cultural_note: "海外のホテルでは、最初に挨拶（Helloなど）を交わすのがマナーです。",
        cultural_note_en: "In hotels abroad, it is customary to exchange a greeting (like 'Hello') first."
      }
    },
    {
      scenario: {
        npc_role: "Receptionist",
        npc_dialogue: "Certainly. May I have your name, please?",
        description: "名前を聞かれました。「私の名前は田中です」と答えてください。（※田中を自分の名前に置き換えても構いません）",
        description_en: "You are asked for your name. Reply, 'My name is Tanaka.' (You can replace Tanaka with your own name.)",
        target_sentence: "My name is Tanaka.",
      },
      evaluation: {
        npc_reaction: "Thank you, Mr. Tanaka. I have your reservation here.",
        score: 10,
        explanation: "シンプルでわかりやすい自己紹介です。",
        explanation_en: "A simple and clear self-introduction.",
        alternative_phrases: [
          { phrase: "I'm Tanaka.", nuance: "よりカジュアルな言い方です。", nuance_en: "A more casual way to say it." },
          { phrase: "The reservation is under Tanaka.", nuance: "「田中という名前で予約しています」というスマートな表現です。", nuance_en: "A smart way to say 'The reservation is under the name Tanaka'." }
        ],
        cultural_note: "予約名を伝えるときは、苗字（Family name/Last name）を伝えるのが一般的です。",
        cultural_note_en: "When giving your name for a reservation, it is common to provide your family name/last name."
      }
    },
    {
      scenario: {
        npc_role: "Receptionist",
        npc_dialogue: "Here is your room key. Breakfast is served on the ground floor.",
        description: "朝食の時間を尋ねてください。「朝食は何時からですか？」",
        description_en: "Ask for the breakfast time. 'What time is breakfast served?'",
        target_sentence: "What time is breakfast served?",
      },
      evaluation: {
        npc_reaction: "Breakfast is served from 6:30 AM to 10:00 AM.",
        score: 10,
        explanation: "ホテルのサービス時間を尋ねる際の基本的な表現です。",
        explanation_en: "A basic expression for asking about hotel service hours.",
        alternative_phrases: [
          { phrase: "When is breakfast?", nuance: "よりカジュアルな言い方です。", nuance_en: "A more casual way to ask." }
        ],
        cultural_note: "朝食の時間はホテルによって異なるので、チェックイン時に確認しておくと安心です。",
        cultural_note_en: "Breakfast times vary by hotel, so it's a good idea to confirm when checking in."
      }
    },
    {
      scenario: {
        npc_role: "Receptionist",
        npc_dialogue: "Good morning. How was your stay?",
        description: "チェックアウトの際です。「チェックアウトをお願いします」と伝えてください。",
        description_en: "You are checking out. Say 'I would like to check out, please.'",
        target_sentence: "I would like to check out, please.",
      },
      evaluation: {
        npc_reaction: "I hope you enjoyed your stay. May I have your room key?",
        score: 10,
        explanation: "丁寧なチェックアウトの申し出です。",
        explanation_en: "A polite way to ask to check out.",
        alternative_phrases: [
          { phrase: "Check out, please.", nuance: "シンプルですが伝わります。", nuance_en: "Simple, but gets the point across." }
        ],
        cultural_note: "チェックアウトの際は、ミニバーの利用など追加精算がないか確認されます。",
        cultural_note_en: "When checking out, they may ask if you had any additional charges like minibar usage."
      }
    }
  ],
  restaurant: [
    {
      scenario: {
        npc_role: "Waiter",
        npc_dialogue: "Are you ready to order?",
        description: "注文を聞かれました。「もう少し時間をいただけますか？」と伝えてください。",
        description_en: "You are asked if you are ready to order. Say, 'Could we have a little more time, please?'",
        target_sentence: "Could we have a little more time, please?",
      },
      evaluation: {
        npc_reaction: "Of course. Take your time. I'll be back in a moment.",
        score: 10,
        explanation: "丁寧で、ウェルターに対して配慮のある表現です。",
        explanation_en: "A polite expression that shows consideration for the waiter.",
        alternative_phrases: [
          { phrase: "Not yet, please.", nuance: "少しぶっきらぼうに聞こえる可能性があります。", nuance_en: "Might sound a bit abrupt." },
          { phrase: "We need a few more minutes.", nuance: "より具体的に時間が必要であることを伝える表現です。", nuance_en: "A more specific way to convey that you need more time." }
        ],
        cultural_note: "注文が決まっていないときは、メニューを開いたままにしておくと「まだ決まっていない」というサインになります。",
        cultural_note_en: "When you haven't decided what to order, keeping the menu open is a sign that you are 'not ready yet'."
      }
    },
    {
      scenario: {
        npc_role: "Waiter",
        npc_dialogue: "Okay, what would you like to have?",
        description: "注文が決まりました。「このステーキをお願いします」とメニューを指さしながら伝えてください。",
        description_en: "You are ready to order. Say, 'I will have this steak, please.' while pointing at the menu.",
        target_sentence: "I will have this steak, please.",
      },
      evaluation: {
        npc_reaction: "Excellent choice. How would you like your steak cooked?",
        score: 10,
        explanation: "「I'll have ~」は注文時の最も一般的な表現です。",
        explanation_en: "'I'll have ~' is the most common expression when ordering.",
        alternative_phrases: [
          { phrase: "I'd like this steak, please.", nuance: "同様に丁寧な表現です。", nuance_en: "An equally polite expression." },
          { phrase: "This one, please.", nuance: "メニューを指さしながら言う簡潔な表現です。", nuance_en: "A concise expression used while pointing at the menu." }
        ],
        cultural_note: "海外では「This one, please」とメニューを指差すだけで通じることが多いです。",
        cultural_note_en: "Abroad, simply pointing at the menu and saying 'This one, please' is often enough."
      }
    },
    {
      scenario: {
        npc_role: "Waiter",
        npc_dialogue: "What would you like to drink?",
        description: "飲み物を聞かれました。「お水を一杯お願いします」と伝えてください。",
        description_en: "You are asked for your drink order. Say 'I'll have a glass of water, please.'",
        target_sentence: "I'll have a glass of water, please.",
      },
      evaluation: {
        npc_reaction: "Certainly. Sparkling or still?",
        score: 10,
        explanation: "飲み物を注文する際の定番表現です。",
        explanation_en: "A standard expression when ordering drinks.",
        alternative_phrases: [
          { phrase: "Just water, please.", nuance: "シンプルに水だけを頼む表現です。", nuance_en: "A simple way to ask for just water." }
        ],
        cultural_note: "海外のレストランでは、無料の水（tap water）と有料のミネラルウォーターがあります。",
        cultural_note_en: "In restaurants abroad, there is often a distinction between free tap water and bottled mineral water."
      }
    },
    {
      scenario: {
        npc_role: "Waiter",
        npc_dialogue: "How was everything?",
        description: "食事が終わりました。「お会計をお願いします」と伝えてください。",
        description_en: "You have finished eating. Say 'Could I have the bill, please?'",
        target_sentence: "Could I have the bill, please?",
      },
      evaluation: {
        npc_reaction: "Of course. I'll bring it right away.",
        score: 10,
        explanation: "丁寧にお会計を頼む表現です。",
        explanation_en: "A polite way to ask for the bill.",
        alternative_phrases: [
          { phrase: "Check, please.", nuance: "カジュアルですが、よく使われます。", nuance_en: "Casual but very commonly used." }
        ],
        cultural_note: "アメリカ英語では check、イギリス英語では bill を使うのが一般的です。",
        cultural_note_en: "It is common to use 'check' in American English and 'bill' in British English."
      }
    }
  ],
  shopping: [
    {
      scenario: {
        npc_role: "Shop Assistant",
        npc_dialogue: "Hello! Are you looking for anything in particular?",
        description: "店員に話しかけられました。「見ているだけです、ありがとう」と答えてください。",
        description_en: "A shop assistant talks to you. Answer 'I'm just looking, thank you.'",
        target_sentence: "I'm just looking, thank you.",
      },
      evaluation: {
        npc_reaction: "Sure, let me know if you need any help.",
        score: 10,
        explanation: "自分のペースで買い物をしたい時の定番フレーズです。",
        explanation_en: "A classic phrase when you want to shop at your own pace.",
        alternative_phrases: [
          { phrase: "Just browsing, thanks.", nuance: "同様に使えるカジュアルな表現です。", nuance_en: "A similarly casual expression." }
        ],
        cultural_note: "海外のお店では入店時に挨拶されることが多いので、笑顔で返すのがマナーです。",
        cultural_note_en: "In shops abroad, you are often greeted when entering, so it's polite to reply with a smile."
      }
    },
    {
      scenario: {
        npc_role: "Shop Assistant",
        npc_dialogue: "That's a nice jacket.",
        description: "服を試着したいです。「これを試着してもいいですか？」と聞いてください。",
        description_en: "You want to try on clothes. Ask 'Can I try this on?'",
        target_sentence: "Can I try this on?",
      },
      evaluation: {
        npc_reaction: "Of course! The fitting rooms are right over there.",
        score: 10,
        explanation: "試着を申し出る際の自然な表現です。",
        explanation_en: "A natural expression to ask to try something on.",
        alternative_phrases: [
          { phrase: "Where is the fitting room?", nuance: "試着室の場所を直接聞く表現です。", nuance_en: "Directly asking for the fitting room location." }
        ],
        cultural_note: "試着室には持ち込めるアイテム数が制限されていることがあります。",
        cultural_note_en: "There may be a limit to the number of items you can take into the fitting room."
      }
    },
    {
      scenario: {
        npc_role: "Shop Assistant",
        npc_dialogue: "How does it fit?",
        description: "サイズが合いませんでした。「これの小さいサイズはありますか？」と聞いてください。",
        description_en: "The size doesn't fit. Ask 'Do you have this in a smaller size?'",
        target_sentence: "Do you have this in a smaller size?",
      },
      evaluation: {
        npc_reaction: "Let me check in the back for you.",
        score: 10,
        explanation: "別のサイズを探していることを伝える表現です。",
        explanation_en: "An expression conveying that you are looking for a different size.",
        alternative_phrases: [
          { phrase: "Do you have a medium?", nuance: "具体的なサイズを指定する表現です。", nuance_en: "An expression specifying a particular size." }
        ],
        cultural_note: "海外のサイズ表記は日本と異なることが多いので注意が必要です。",
        cultural_note_en: "Be aware that sizing standards abroad often differ from those in your home country."
      }
    },
    {
      scenario: {
        npc_role: "Shop Assistant",
        npc_dialogue: "Did you find everything you needed?",
        description: "購入を決めました。「これを買います」と伝えてください。",
        description_en: "You have decided to purchase. Say 'I'll take this.'",
        target_sentence: "I'll take this.",
      },
      evaluation: {
        npc_reaction: "Great! I can ring you up at this register.",
        score: 10,
        explanation: "商品を買う意思を伝えるシンプルな表現です。",
        explanation_en: "A simple expression conveying your intention to buy the item.",
        alternative_phrases: [
          { phrase: "I'd like to buy this.", nuance: "より丁寧な表現です。", nuance_en: "A more polite expression." }
        ],
        cultural_note: "レジでは「袋は必要ですか？（Do you need a bag?）」とよく聞かれます。",
        cultural_note_en: "At the register, you are often asked 'Do you need a bag?'"
      }
    }
  ],
  taxi: [
    {
      scenario: {
        npc_role: "Taxi Driver",
        npc_dialogue: "Hello, where to?",
        description: "目的地を伝えます。「中央駅までお願いします」と答えてください。",
        description_en: "Tell the driver your destination. Answer 'I'd like to go to the Central Station, please.'",
        target_sentence: "I'd like to go to the Central Station, please.",
      },
      evaluation: {
        npc_reaction: "Sure thing. Buckle up!",
        score: 10,
        explanation: "行き先を丁寧に伝える表現です。",
        explanation_en: "A polite expression to convey your destination.",
        alternative_phrases: [
          { phrase: "Central Station, please.", nuance: "簡潔でよく使われる表現です。", nuance_en: "A concise and commonly used expression." }
        ],
        cultural_note: "乗車したらすぐにシートベルトを締めるようにしましょう。",
        cultural_note_en: "Make sure to fasten your seatbelt as soon as you get in."
      }
    },
    {
      scenario: {
        npc_role: "Taxi Driver",
        npc_dialogue: "Traffic isn't too bad today.",
        description: "時間を尋ねます。「そこまでどのくらいかかりますか？」と聞いてください。",
        description_en: "Ask about the time. 'How long will it take to get there?'",
        target_sentence: "How long will it take to get there?",
      },
      evaluation: {
        npc_reaction: "It should take about 15 minutes.",
        score: 10,
        explanation: "所要時間を尋ねる一般的な表現です。",
        explanation_en: "A common expression to ask how long a trip will take.",
        alternative_phrases: [
          { phrase: "When will we arrive?", nuance: "到着時間を尋ねる表現です。", nuance_en: "An expression asking for the arrival time." }
        ],
        cultural_note: "渋滞などで予想より時間がかかることもあるため、時間に余裕を持つことが大切です。",
        cultural_note_en: "It's important to allow extra time as traffic can make the trip longer than expected."
      }
    },
    {
      scenario: {
        npc_role: "Taxi Driver",
        npc_dialogue: "We are getting close.",
        description: "降りる場所を指示します。「ここで止めてもらえますか？」と伝えてください。",
        description_en: "Instruct the driver where to drop you off. Say 'Could you stop here, please?'",
        target_sentence: "Could you stop here, please?",
      },
      evaluation: {
        npc_reaction: "Alright, pulling over right here.",
        score: 10,
        explanation: "降車位置を丁寧に指示する表現です。",
        explanation_en: "A polite expression to indicate where you want to be dropped off.",
        alternative_phrases: [
          { phrase: "Right here is fine.", nuance: "カジュアルに降車場所を伝える表現です。", nuance_en: "A casual way to tell the driver where to stop." }
        ],
        cultural_note: "安全な場所に車を停められるよう、少し早めに伝えるのが良いでしょう。",
        cultural_note_en: "It's best to let them know a bit early so they can pull over safely."
      }
    },
    {
      scenario: {
        npc_role: "Taxi Driver",
        npc_dialogue: "That will be $25.50.",
        description: "支払い方法を確認します。「クレジットカードは使えますか？」と聞いてください。",
        description_en: "Check the payment method. Ask 'Do you accept credit cards?'",
        target_sentence: "Do you accept credit cards?",
      },
      evaluation: {
        npc_reaction: "Yes, I do. You can tap your card here.",
        score: 10,
        explanation: "クレジットカードが使えるか確認する定番フレーズです。",
        explanation_en: "A standard phrase to check if credit cards are accepted.",
        alternative_phrases: [
          { phrase: "Can I pay by card?", nuance: "同様によく使われる表現です。", nuance_en: "An equally common expression." }
        ],
        cultural_note: "国によっては現金のみのタクシーもあるため、乗車前に確認すると安心です。",
        cultural_note_en: "In some countries, taxis may be cash-only, so it's safe to check before getting in."
      }
    }
  ]
};

// 簡易的な評価ロジック
export function evaluateUserAnswer(
  userAnswer: string,
  scenarioData: MockScenarioData
): Evaluation {
  const target = scenarioData.scenario.target_sentence.toLowerCase().replace(/[.,!?]/g, '').trim();
  const user = userAnswer.toLowerCase().replace(/[.,!?]/g, '').trim();

  let score = 0;
  let explanation = '';
  let explanation_en = '';

  if (target === user) {
    score = 10;
    explanation = scenarioData.evaluation.explanation;
    explanation_en = scenarioData.evaluation.explanation_en || '';
  } else if (user.length > 0 && target.includes(user)) {
    score = 7;
    explanation = `惜しいです！正解は "${scenarioData.scenario.target_sentence}" です。あなたの回答も意味は伝わるかもしれません。`;
    explanation_en = `Close! The correct answer is "${scenarioData.scenario.target_sentence}". Your answer might still be understood.`;
  } else {
    score = 3;
    explanation = `正解は "${scenarioData.scenario.target_sentence}" でした。違う表現ですが、会話が続くこともあります。`;
    explanation_en = `The correct answer was "${scenarioData.scenario.target_sentence}". Although a different expression, the conversation might still continue.`;
  }

  return {
    ...scenarioData.evaluation,
    score,
    explanation,
    explanation_en,
  };
}
