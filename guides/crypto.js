export const CRYPTO_GUIDES = [
  {
    id: 'what-is-crypto',
    icon: '₿',
    title: 'What is cryptocurrency?',
    summary: 'A plain-language explanation of digital assets, blockchains, and how crypto differs from money.',
    readTime: '12 min read',
    published: '2025-01-12',
    updated: '2025-11-28',
    source: 'CoinGecko, 2025',
    stats: [
      { label: 'Total coins tracked', value: '15,000+' },
      { label: 'Bitcoin market share', value: '~55%' },
      { label: 'Ethereum market share', value: '~17%' },
      { label: 'Network security', value: 'Proof-of-Work / Proof-of-Stake' }
    ],
    sections: [
      {
        heading: 'What it is',
        body: 'Cryptocurrency is a digital asset recorded on a blockchain — a shared, tamper-resistant ledger that many computers maintain together. Unlike bank money, it is not issued by a central bank or government, so no single institution can print, freeze, or destroy it at will. The value of a cryptocurrency comes from the network of users who agree to accept it, from the scarcity of a fixed supply, or from both. Bitcoin, the first cryptocurrency, was created in 2009 as a peer-to-peer electronic cash system. Today there are thousands of different coins and tokens, each with its own rules, supply, and purpose. Some are meant to be stores of value like digital gold, some are used for payments, and some power decentralized applications that run on the network.'
      },
      {
        heading: 'How a blockchain works',
        body: 'A blockchain is a chain of blocks, each containing a list of transactions. When a new transaction happens, computers across the network verify it and bundle it into a new block. Once a block is added, it is linked to the previous block cryptographically, so changing one block would break the entire chain — which is why the ledger is considered tamper-resistant. This design means ownership is recorded transparently, without a middleman, and cannot be altered by one party alone. Miners or validators compete to solve cryptographic puzzles or stake their coins, which is how the network is secured and how new coins are created.'
      },
      {
        heading: 'How it differs from money',
        body: 'Bank money is created by central banks and regulated by governments. Crypto is created by the network itself, under rules that are written into the code. Bank money can be frozen, seized, or debased by authorities. Crypto cannot be frozen or debased by any single party — but it can also be lost, stolen, or become worthless if the network fails. This is the fundamental trade-off: decentralization removes control but also removes the safety net that central institutions provide.'
      },
      {
        heading: 'Why people buy it',
        body: 'Investors treat crypto as a high-risk, high-potential-return asset. Some buy it as a store of value, similar to gold — a hedge against inflation or currency devaluation. Others buy it for speculation, betting that its price will rise. Some use it for payments, sending value across borders without a bank. Each use case has a different risk profile, and a coin that is excellent for payments may be a poor store of value. Understanding which role you want a coin to play is the first step in deciding whether it belongs in your portfolio.'
      },
      {
        heading: 'Types of crypto',
        body: 'There are three broad categories. Store-of-value coins, like Bitcoin, are designed to hold value over time — they are the closest thing to digital gold. Payment coins, like some stablecoins or payment-focused tokens, are designed to be spent. Utility tokens, like many decentralized application tokens, are designed to be used within a specific ecosystem. Each category has a different purpose, a different risk profile, and a different way to be valued.'
      },
      {
        heading: 'Key risks',
        body: 'Volatility, scams, and lost access are the biggest dangers. Prices can swing 10% or more in a single day, and a position can lose value quickly. Fake websites, fake airdrops, and fake support accounts target beginners. Lost seed phrases mean lost access forever — there is no customer support, no reset password, no recovery. Never invest more than you can afford to lose, and keep private keys and seed phrases offline and private. A wallet with no backups is a wallet with no recovery.'
      },
      {
        heading: 'Where it fits',
        body: 'Most financial planners treat crypto as a small, speculative slice of a portfolio — not the core. It can add upside, but it should not be your savings foundation. A common rule of thumb is to keep crypto to a single-digit percentage of your total net worth, so that even a total loss does not derail your financial plan. The right allocation depends on your age, goals, risk tolerance, and how much you understand about the technology. A 30-year-old with a high risk tolerance might hold 5-10%; a 60-year-old near retirement might hold 1-2%.'
      },
      {
        heading: 'How to get started',
        body: 'Start by learning the basics, then choose a reputable exchange, then hold a small amount in a wallet you control. Do not put all your coins on an exchange. Do not send coins to an address you do not recognize. Do not share your seed phrase with anyone, ever. And do not invest money you need for essentials — crypto is for money you can afford to lose. Start with a small amount, learn the mechanics, and scale up only when you understand what you are doing.'
      }
    ],
    faq: [
      { q: 'Is cryptocurrency legal?', a: 'Cryptocurrency is legal in most countries, but rules vary. Some countries ban it, some regulate it, and some have no clear rules. Check the rules in your jurisdiction before buying or holding crypto.' },
      { q: 'Can I lose all my money?', a: 'Yes. Crypto is volatile and can lose value quickly. Only invest what you can afford to lose, and never invest money you need for essentials.' },
      { q: 'Do I need a wallet?', a: 'Yes. A wallet is where you store your coins. You can use an exchange wallet, a software wallet, or a hardware wallet. Self-custody gives you more control but also more responsibility.' },
      { q: 'How do I start?', a: 'Learn the basics, choose a reputable exchange, hold a small amount in a wallet you control, and scale up only when you understand what you are doing.' }
    ]
  },
  {
    id: 'crypto-risks',
    icon: '!',
    title: 'Crypto risks every beginner should know',
    summary: 'Volatility, exchange risk, and the rules of self-custody — explained clearly.',
    readTime: '12 min read',
    published: '2025-01-12',
    updated: '2025-11-28',
    source: 'CoinGecko, 2025',
    stats: [
      { label: 'Avg daily BTC volatility', value: '~3-5%' },
      { label: 'Monthly swings (BTC)', value: '20-50%' },
      { label: 'Exchange failures (since 2017)', value: '20+' },
      { label: 'Recommended crypto allocation', value: '1-5%' }
    ],
    sections: [
      {
        heading: 'Volatility',
        body: 'Crypto prices can move 10% or more in a day, and 50% or more in a month. This is the single biggest risk: your balance can drop sharply before it rises again. Volatility is not a bug — it is the price of admission for the potential returns. But it means your position can be wiped out in a single bad day, which is why position sizing matters so much. A 10% position that drops 50% is still a 5% loss; a 50% position that drops 50% is a 25% loss.'
      },
      {
        heading: 'Exchange risk',
        body: 'Exchanges hold your coins for you, which creates counterparty risk. If an exchange fails, gets hacked, or freezes withdrawals, your funds can be at risk. The industry has seen several major exchange failures, and each one wiped out thousands of users. Holding coins on an exchange is convenient, but it means trusting a third party with your money. A reputable exchange with strong security is better than a convenient one, but even reputable exchanges have failed.'
      },
      {
        heading: 'Self-custody',
        body: 'Holding your own keys gives you control but also full responsibility. Losing your seed phrase means losing access forever — there is no customer support, no reset password, no recovery. Back up your seed phrase offline, never online, and never store it in a cloud account or email. A hardware wallet adds an extra layer of protection, but the seed phrase is still the most important thing to protect. Write it down, store it in a safe place, and never share it with anyone.'
      },
      {
        heading: 'Scams and phishing',
        body: 'Fake websites, fake airdrops, and fake support accounts target beginners. Scammers create websites that look identical to real exchanges, trick users into entering their seed phrase, and drain their wallets. Verify URLs carefully, never enter a seed phrase on any website, and never send coins to an address you do not recognize. If something sounds too good to be true, it probably is. A 1000% airdrop is a scam; a legitimate exchange will not ask you to send coins to an unknown address.'
      },
      {
        heading: 'Regulatory risk',
        body: 'Rules for crypto are still evolving and vary by country. A change in regulation can affect trading, tax treatment, or availability. Some countries have banned crypto entirely; others have created clear frameworks. A coin that is legal in one country may be restricted in another. Stay informed about the rules in your jurisdiction, and do not assume that a coin is legal simply because it exists. Regulatory risk is real and can affect your ability to trade, hold, or even access your coins.'
      },
      {
        heading: 'Liquidity risk',
        body: 'Some coins trade infrequently, which means exiting a large position can be hard. A $10,000 trade in a liquid coin might move the price by 0.1%; the same trade in a low-liquidity coin might move it by 5%. Liquidity is a hidden risk: you might own a coin that is hard to sell without moving the price against you. Check trading volume before buying a coin, and avoid coins with very low volume.'
      },
      {
        heading: 'Technology risk',
        body: 'A blockchain can be hacked, a smart contract can have a bug, or a network can fail. The technology is young and unproven at scale. A bug in a smart contract can drain a protocol; a 51% attack can alter the ledger. Technology risk is hard to predict and hard to insure against. The best protection is to hold a small amount in any single protocol and to diversify across different networks.'
      },
      {
        heading: 'How to manage risk',
        body: 'Only invest what you can afford to lose. Keep a small allocation, not the whole portfolio. Use a hardware wallet for long-term holdings. Verify exchanges carefully. Back up your seed phrase offline. Check liquidity before buying. And review your positions regularly — not to chase headlines, but to confirm your plan is still working. Risk management is not a one-time decision; it is an ongoing practice.'
      }
    ],
    faq: [
      { q: 'What is the biggest risk of crypto?', a: 'Volatility is the biggest risk. Prices can move 10% or more in a day and 50% or more in a month. Position sizing is the best protection.' },
      { q: 'Should I hold crypto on an exchange?', a: 'Holding on an exchange is convenient but creates counterparty risk. For long-term holdings, use a hardware wallet. For short-term trading, a reputable exchange is acceptable.' },
      { q: 'What is self-custody?', a: 'Self-custody means holding your own keys. It gives you control but also full responsibility. Losing your seed phrase means losing access forever.' },
      { q: 'How do I protect against scams?', a: 'Verify URLs carefully, never enter a seed phrase on any website, and never send coins to an address you do not recognize.' }
    ]
  },
  {
    id: 'crypto-vs-stocks',
    icon: '⇄',
    title: 'Crypto vs stocks: key differences',
    summary: 'How digital assets differ from traditional equities — and why both exist.',
    readTime: '12 min read',
    published: '2025-01-12',
    updated: '2025-11-28',
    source: 'CoinGecko, 2025',
    stats: [
      { label: 'BTC 5-year return (approx.)', value: '~150%/yr' },
      { label: 'S&P 500 5-year return (approx.)', value: '~13%/yr' },
      { label: 'BTC 30-day volatility', value: '~50%' },
      { label: 'S&P 500 30-day volatility', value: '~15%' }
    ],
    sections: [
      {
        heading: 'What they are',
        body: 'Stocks represent ownership in a company. Crypto represents a digital asset recorded on a blockchain — often tied to no company at all. A stock gives you a claim on a company’s profits and assets. A crypto coin gives you a claim on a network’s value, which is much harder to define and value. A stock is a claim on a business; a crypto coin is a claim on a network. They serve different purposes and should not be treated as interchangeable.'
      },
      {
        heading: 'Volatility and liquidity',
        body: 'Crypto is typically more volatile and less liquid than large-cap stocks. Big moves happen quickly, and exiting a large position can be harder. A $100,000 stock trade might move the price by a fraction of a percent; the same amount in a small-cap crypto coin might move the price by 5%. Liquidity also varies — large-cap stocks trade thousands of times per day, while some small-cap coins trade only a few times. High volatility means high potential returns and high potential losses.'
      },
      {
        heading: 'Regulation',
        body: 'Stocks are heavily regulated and traded on established exchanges with clear rules, reporting requirements, and investor protections. Crypto is less regulated, and rules vary by country — a factor for both safety and risk. Stock markets have decades of regulatory history; crypto markets are still being defined. Regulation provides safety and transparency but also limits innovation. Crypto offers innovation but at the cost of uncertainty.'
      },
      {
        heading: 'Use cases',
        body: 'Stocks are often held for long-term growth and dividends. Crypto is used for speculation, payments, and portfolio diversification — sometimes all three. A stock is a claim on a business; a crypto coin is a claim on a network. They serve different purposes and should not be treated as interchangeable. A stock is a financial instrument; a crypto coin is a digital asset that can serve many purposes.'
      },
      {
        heading: 'Tax treatment',
        body: 'Stocks are taxed as capital gains or dividends under clear rules. Crypto is taxed as property in most jurisdictions, which means different rules for gains, losses, and holding periods. Tax treatment varies by country and by how you use the coin. A stock held for a year is taxed differently than a crypto coin held for a year. Consult a tax professional for your specific situation.'
      },
      {
        heading: 'How to think about both',
        body: 'They are not competitors; they are different tools. Many investors hold both, with crypto as a small, speculative slice. The key is to understand what each asset does and does not do, and to size each position accordingly. A 5% allocation to crypto is very different from a 50% allocation, even if both are “crypto.” A stock portfolio is a plan; a crypto allocation is a bet.'
      },
      {
        heading: 'Choosing between them',
        body: 'If you want stable, regulated growth, stocks are the better fit. If you want high-risk, high-potential-return exposure, crypto is the better fit. If you want both, hold both — but keep crypto small. And always remember that neither asset is risk-free. Stocks can crash; crypto can crash harder. The only way to manage risk is to size your positions and diversify.'
      },
      {
        heading: 'Putting it together',
        body: 'Stocks and crypto serve different purposes. Stocks are for long-term growth and stability. Crypto is for speculation and diversification. The right allocation depends on your age, goals, and risk tolerance. A 30-year-old might hold 80% stocks and 5% crypto; a 60-year-old might hold 50% stocks and 1% crypto. The key is to understand what each asset does and does not do, and to size each position accordingly.'
      }
    ],
    faq: [
      { q: 'Are crypto and stocks the same thing?', a: 'No. Stocks represent ownership in a company; crypto represents a digital asset recorded on a blockchain. They serve different purposes and should not be treated as interchangeable.' },
      { q: 'Which is more volatile?', a: 'Crypto is typically more volatile than large-cap stocks. Big moves happen quickly, and exiting a large position can be harder.' },
      { q: 'Which is better for long-term growth?', a: 'Stocks are better for long-term growth and stability. Crypto is better for speculation and diversification. Many investors hold both.' },
      { q: 'How should I allocate between them?', a: 'Keep crypto small — a single-digit percentage of your portfolio. Stocks can be the core of your portfolio. The right allocation depends on your age, goals, and risk tolerance.' }
    ]
  },
  {
    id: 'reading-charts',
    icon: '▲',
    title: 'How to read a price chart',
    summary: 'What a chart shows, what it cannot tell you, and how to use it responsibly.',
    readTime: '12 min read',
    published: '2025-01-12',
    updated: '2025-11-28',
    source: 'CoinGecko, 2025',
    stats: [
      { label: 'Candlestick types', value: 'Green / Red' },
      { label: 'Common moving averages', value: '20 / 50 / 200-day' },
      { label: 'Volume signal', value: 'High = conviction' },
      { label: 'Chart accuracy', value: 'Past, not future' }
    ],
    sections: [
      {
        heading: 'What a chart shows',
        body: 'A chart shows price over time — the highs, lows, and trend. It is a record of what happened, not a prediction of what will happen. A candlestick chart shows the open, high, low, and close for each period. A line chart shows only the close. Both are useful, but neither tells you where the price will go next. A chart is a record, not a forecast.'
      },
      {
        heading: 'Candlesticks',
        body: 'A candlestick shows the open, high, low, and close for a period. A green candle means the close was higher than the open; a red candle means the close was lower. The body shows the range between open and close; the wick shows the high and low. Candlesticks are the most common chart type and the easiest to read once you understand the basics.'
      },
      {
        heading: 'Support and resistance',
        body: 'Support is a price level where buying has historically pushed the price up. Resistance is a level where selling has pushed it down. They are hints, not guarantees. A price that breaks through support might keep falling; a price that breaks through resistance might keep rising. Support and resistance are patterns, not rules. A level that held for six months can break in a day.'
      },
      {
        heading: 'Moving averages',
        body: 'A moving average smooths price over a period and shows the trend. A rising average suggests upward momentum; a falling one suggests the opposite. A 50-day moving average is a common benchmark — when the price is above it, the trend is usually considered upward. But moving averages are lagging indicators, so they confirm trends rather than predict them. They are useful for confirming a trend, not for predicting one.'
      },
      {
        heading: 'Volume',
        body: 'Volume shows how many units traded at a price. High volume on a move suggests conviction; low volume suggests a weak signal. A breakout with high volume is more likely to hold; a breakout with low volume is more likely to fail. Volume is one of the most useful signals in a chart, but it should be used in context, not in isolation. A high-volume move in a bear market is different from a high-volume move in a bull market.'
      },
      {
        heading: 'Trend lines',
        body: 'A trend line connects highs or lows and shows the direction of the trend. An upward trend line connects higher lows; a downward trend line connects lower highs. Trend lines are useful for confirming the direction of the market, but they are not predictions. A trend line can break at any time, and a break can be the start of a new trend.'
      },
      {
        heading: 'What charts cannot tell you',
        body: 'Charts do not predict the future. They show the past and present. Using them as a crystal ball is the most common beginner mistake. A chart can tell you where the price has been, but not where it is going. The only way to use a chart responsibly is to treat it as a record, not a forecast. A chart is a tool, not a crystal ball.'
      },
      {
        heading: 'Putting it together',
        body: 'A chart is a tool, not a crystal ball. Use it to confirm what you already know, not to replace your judgment. Look at the trend, the volume, and the support and resistance levels. Then ask yourself: does this match my plan? If it does, hold. If it does not, adjust. The chart is a guide, not a decision-maker. Use it to confirm your plan, not to make impulsive decisions.'
      }
    ],
    faq: [
      { q: 'Can a chart predict the future?', a: 'No. A chart shows the past and present. Using it as a crystal ball is the most common beginner mistake.' },
      { q: 'What is a candlestick?', a: 'A candlestick shows the open, high, low, and close for a period. A green candle means the close was higher than the open; a red candle means the close was lower.' },
      { q: 'What is a moving average?', a: 'A moving average smooths price over a period and shows the trend. A rising average suggests upward momentum; a falling one suggests the opposite.' },
      { q: 'What does volume tell me?', a: 'Volume shows how many units traded at a price. High volume on a move suggests conviction; low volume suggests a weak signal.' }
    ]
  }
];
