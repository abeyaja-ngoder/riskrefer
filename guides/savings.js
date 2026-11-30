export const SAVINGS_GUIDES = [
  {
    id: 'compound-interest',
    icon: '%',
    title: 'How compound interest works',
    summary: 'Why small, consistent contributions grow faster than you expect over time.',
    readTime: '12 min read',
    published: '2025-01-12',
    updated: '2025-11-28',
    source: 'Investopedia, 2025',
    stats: [
      { label: '$200/mo @ 8% for 30 yrs', value: '~$77,000' },
      { label: '$200/mo @ 5% for 30 yrs', value: '~$57,000' },
      { label: '$1,000 @ 10% for 30 yrs', value: '~$17,449' },
      { label: 'Time in market', value: 'Beats timing' }
    ],
    sections: [
      {
        heading: 'The core idea',
        body: 'Compound interest means your earnings start earning interest too. Instead of earning interest only on your original deposit, you earn it on your growing balance. This is the difference between simple interest — which grows linearly — and compound interest — which grows exponentially. Over time, the difference is enormous. A $1,000 deposit at 10% simple interest grows to $1,100 per year, forever. The same $1,000 at 10% compound interest grows to $1,100, then $1,210, then $1,331, then $1,464 — each year growing on a larger base.'
      },
      {
        heading: 'Why time matters more than amount',
        body: 'A $200 monthly contribution at 8% annual return grows to roughly $77,000 over 30 years — even though you only put in $72,000. The extra comes from interest on interest. The earlier you start, the more time your money has to compound. A $200 monthly contribution at age 25 will be worth far more at age 65 than the same contribution at age 45. The difference is not the amount — it is the time.'
      },
      {
        heading: 'A simple example',
        body: '$1,000 at 10% per year grows to $1,100 in year one, $1,210 in year two, $1,331 in year three — and so on. Each year grows on a larger base, which is why growth accelerates. The same $1,000 at 5% grows to $1,050, $1,102.50, $1,157.63 — a slower but still positive curve. The difference between 5% and 10% over 30 years is the difference between roughly $4,000 and $17,000. A small difference in rate compounds into a large difference in outcome.'
      },
      {
        heading: 'The power of consistency',
        body: 'Consistent contributions matter more than the size of any single contribution. A $200 monthly contribution for 30 years will outperform a $1,000 annual contribution for 30 years — even though the annual contribution is larger, the monthly contribution compounds more often and stays invested longer. Consistency beats size over time.'
      },
      {
        heading: 'How it works in practice',
        body: 'In practice, compound interest works through your investment account. You contribute money, the account earns interest, the interest is added to the balance, and the new balance earns interest the next period. Over time, the interest becomes a larger and larger share of the total balance. This is why early contributions are so powerful — they have more time to compound.'
      },
      {
        heading: 'Practical takeaway',
        body: 'Start early and stay consistent. Time in the market beats timing the market, and even small monthly contributions add up dramatically over decades. The most important decision is not the amount you contribute — it is when you start. A $100 monthly contribution at age 25 is worth more at age 65 than a $500 monthly contribution at age 45.'
      },
      {
        heading: 'Common mistakes',
        body: 'Stopping contributions when markets dip, chasing higher returns with riskier assets, and expecting compound growth to fix a bad budget. Compounding amplifies whatever you feed it — good or bad. A bad budget will compound into a worse situation. A good budget will compound into a strong one. Do not let a market dip make you stop contributing; the dip is the opportunity to buy more.'
      },
      {
        heading: 'How to use it',
        body: 'Use a compound interest calculator to see what your contributions will be worth over time. Adjust the rate, the contribution, and the timeline to see different outcomes. The calculator in this app shows future value, total contributions, and interest earned — the three numbers you need to understand your plan. Use it to test different scenarios, not to make impulsive decisions.'
      }
    ],
    faq: [
      { q: 'What is compound interest?', a: 'Compound interest means your earnings start earning interest too. Instead of earning interest only on your original deposit, you earn it on your growing balance.' },
      { q: 'Why does time matter more than amount?', a: 'A $200 monthly contribution at 8% annual return grows to roughly $77,000 over 30 years — even though you only put in $72,000. The extra comes from interest on interest.' },
      { q: 'How do I start?', a: 'Start early and stay consistent. Use a compound interest calculator to see what your contributions will be worth over time.' },
      { q: 'What is the biggest mistake?', a: 'Stopping contributions when markets dip. The dip is the opportunity to buy more.' }
    ]
  },
  {
    id: 'portfolio-basics',
    icon: '◆',
    title: 'Portfolio basics: diversification',
    summary: 'How spreading money across assets reduces risk — and what it cannot protect against.',
    readTime: '12 min read',
    published: '2025-01-12',
    updated: '2025-11-28',
    source: 'Investopedia, 2025',
    stats: [
      { label: '60/30/10 rule', value: 'Stocks/Bonds/Alt' },
      { label: 'Rebalance frequency', value: '1-2x/year' },
      { label: 'S&P 500 10-yr avg return', value: '~10%' },
      { label: 'Bond 10-yr avg return', value: '~4-5%' }
    ],
    sections: [
      {
        heading: 'The principle',
        body: 'Diversification means holding a mix of assets — stocks, bonds, cash, crypto — so that a downturn in one does not sink the whole portfolio. A diversified portfolio is not risk-free, but it is more resilient than a concentrated one. The key is to hold assets that do not move in the same direction at the same time. Stocks and bonds often move in opposite directions; stocks and crypto often move in the same direction. Understanding how assets move together is the key to real diversification.'
      },
      {
        heading: 'A simple rule of thumb',
        body: 'Many investors use a rough split like 60% stocks, 30% bonds, and 10% alternative assets such as crypto. Your age, goals, and risk tolerance should set the actual numbers. A 30-year-old might hold 80% stocks; a 60-year-old might hold 40%. The rule of thumb is a starting point, not a law.'
      },
      {
        heading: 'Why diversification works',
        body: 'Diversification works because different assets respond differently to the same economic events. When stocks fall, bonds often rise — the two balance each other out. When the economy slows, cash is more stable than stocks. When inflation rises, commodities and real estate often outperform bonds. Diversification does not eliminate risk, but it reduces the impact of any single asset.'
      },
      {
        heading: 'What it does not do',
        body: 'Diversification reduces the impact of any single asset, but it does not eliminate risk. A broad market crash can still hurt a diversified portfolio. Diversification is a tool for managing risk, not a guarantee of safety. A diversified portfolio can still lose 30% in a bad year. The goal is to reduce the impact of any single event, not to eliminate risk entirely.'
      },
      {
        heading: 'How to check your own allocation',
        body: 'Add up each holding, divide by the total, and compare to your target split. If one asset has grown far beyond its share, rebalance by selling or adding to the others. Rebalancing forces you to sell what has risen and buy what has fallen, which is a disciplined habit. A 60% stock allocation that drifts to 80% is not the same as a 60% allocation — it is a more aggressive portfolio with more risk.'
      },
      {
        heading: 'Rebalancing',
        body: 'Rebalancing means returning to your target split over time — often once or twice a year. It is not a daily activity. The goal is to keep your allocation aligned with your plan, not to chase the market. Rebalancing is not about beating the market; it is about staying disciplined. A portfolio that is rebalanced once a year is more likely to stay aligned with its plan than one that is rebalanced daily.'
      },
      {
        heading: 'Common mistakes',
        body: 'Over-diversifying into too many assets, ignoring fees, and rebalancing too often. A portfolio with 50 different stocks is not meaningfully more diversified than one with 10. And rebalancing every day is not discipline — it is noise. A simple, disciplined portfolio beats a complex, reactive one.'
      },
      {
        heading: 'Putting it together',
        body: 'Diversification is not about holding more assets — it is about holding assets that move differently. A portfolio of 10 stocks in the same sector is not meaningfully diversified. A portfolio of 10 stocks across different sectors is. A portfolio of stocks, bonds, and cash is more diversified than a portfolio of 10 stocks. The key is to understand how assets move together and to size each position accordingly.'
      }
    ],
    faq: [
      { q: 'What is diversification?', a: 'Diversification means holding a mix of assets — stocks, bonds, cash, crypto — so that a downturn in one does not sink the whole portfolio.' },
      { q: 'Does diversification eliminate risk?', a: 'No. Diversification reduces the impact of any single asset, but it does not eliminate risk. A broad market crash can still hurt a diversified portfolio.' },
      { q: 'How often should I rebalance?', a: 'Once or twice a year is enough. Rebalancing forces you to sell what has risen and buy what has fallen, which is a disciplined habit.' },
      { q: 'What is the 60/30/10 rule?', a: 'A rough split of 60% stocks, 30% bonds, and 10% alternative assets such as crypto. Your age, goals, and risk tolerance should set the actual numbers.' }
    ]
  },
  {
    id: 'budgeting-basics',
    icon: '▦',
    title: 'Budgeting basics',
    summary: 'A simple framework for knowing where your money goes.',
    readTime: '12 min read',
    published: '2025-01-12',
    updated: '2025-11-28',
    source: 'Investopedia, 2025',
    stats: [
      { label: '50/30/20 rule', value: 'Needs/Wants/Save' },
      { label: '$10 subscription/yr', value: '$120/yr' },
      { label: '$5 daily coffee/yr', value: '~$1,825/yr' },
      { label: 'Automated savings', value: 'Most effective' }
    ],
    sections: [
      {
        heading: 'What a budget is',
        body: 'A budget is a plan for your money — what you earn, what you spend, and what you save. It is not a restriction; it is a map. A budget that is perfect on paper and broken in practice is useless. The goal is a budget you can actually follow, not a budget that is perfect on paper.'
      },
      {
        heading: 'The 50/30/20 rule',
        body: 'A simple split: 50% for needs, 30% for wants, 20% for savings and debt. It is a starting point, not a law — adjust it to your life. Some people need more for needs; others can afford more for savings. The 50/30/20 rule is a framework, not a rule. A single parent with a variable income might need 60% for needs; a single professional with a stable income might need 40%.'
      },
      {
        heading: 'Tracking expenses',
        body: 'You cannot fix what you do not see. Track spending for a month — every coffee, every subscription — to find the leaks. A month of tracking is enough to see where the money goes. The act of tracking changes behavior — people spend less when they know they are tracking.'
      },
      {
        heading: 'Common leaks',
        body: 'Subscriptions, small daily purchases, and impulse buys add up. Small leaks are invisible until they are a flood. A $10 subscription that you forget about is $120 per year — more than most people realize. A $5 daily coffee is $1,825 per year. These are not small leaks — they are significant.'
      },
      {
        heading: 'Needs vs wants',
        body: 'Needs are essential — rent, food, utilities, transportation, insurance. Wants are everything else — entertainment, dining out, hobbies, subscriptions. The line between needs and wants is not always clear. A gym membership is a want; a health insurance plan is a need. The key is to be honest about what is essential and what is not.'
      },
      {
        heading: 'Staying consistent',
        body: 'A budget that is perfect on paper and broken in practice is useless. Review it monthly, adjust, and keep it simple enough to actually follow. A simple budget that you follow beats a complex one that you abandon. The goal is a budget that works, not a budget that is perfect.'
      },
      {
        heading: 'Automating savings',
        body: 'Automate your savings — set up an automatic transfer on payday. The money is gone before you can spend it, which is exactly the point. Automating savings is the single most effective budgeting technique. A $200 automatic transfer on payday is $2,400 per year — more than most people save by hand.'
      },
      {
        heading: 'How to start',
        body: 'Start with a simple spreadsheet or app. Track every expense for one month. Identify the leaks. Set a monthly limit for each category. Review monthly. That is the whole system. A budget is not a complex system — it is a simple one that you actually follow.'
      }
    ],
    faq: [
      { q: 'What is a budget?', a: 'A budget is a plan for your money — what you earn, what you spend, and what you save. It is not a restriction; it is a map.' },
      { q: 'What is the 50/30/20 rule?', a: 'A simple split: 50% for needs, 30% for wants, 20% for savings and debt. It is a starting point, not a law.' },
      { q: 'How do I start?', a: 'Start with a simple spreadsheet or app. Track every expense for one month. Identify the leaks. Set a monthly limit for each category. Review monthly.' },
      { q: 'What is the biggest mistake?', a: 'A budget that is perfect on paper and broken in practice. A simple budget that you follow beats a complex one that you abandon.' }
    ]
  },
  {
    id: 'emergency-fund',
    icon: '◎',
    title: 'Emergency fund: why it matters',
    summary: 'The financial cushion that protects you from the unexpected.',
    readTime: '12 min read',
    published: '2025-01-12',
    updated: '2025-11-28',
    source: 'Investopedia, 2025',
    stats: [
      { label: 'Recommended fund size', value: '3-6 months' },
      { label: 'High-yield savings APY', value: '~4-5%' },
      { label: '$100/mo auto-save', value: '$1,200/yr' },
      { label: 'Rebuild after use', value: 'Before investing' }
    ],
    sections: [
      {
        heading: 'What it is',
        body: 'An emergency fund is cash set aside for unexpected expenses — job loss, medical bills, urgent repairs. It is not for fun money. It is not for a vacation. It is not for a sale. The fund is for emergencies — not for planned expenses, not for wants, not for impulse buys.'
      },
      {
        heading: 'How much',
        body: 'Most planners suggest 3–6 months of essential expenses. That is a rough guide, not a rule — adjust for your job stability and responsibilities. A single parent with a variable income might need more; a stable professional might need less. A 3-month fund is a good start; a 6-month fund is a strong cushion.'
      },
      {
        heading: 'Where to keep it',
        body: 'Keep it in a safe, accessible account — not in crypto or stocks. The point is that you can reach it quickly without losing value. A high-yield savings account is a good fit; a CD is not. The fund is for emergencies — it should be accessible, not locked up.'
      },
      {
        heading: 'How to start',
        body: 'Start small: $500 or one month of expenses, then build. Progress beats perfection — a small fund started today beats a large one planned for someday. Automate the contribution so it happens without you. A $100 monthly automatic transfer is $1,200 per year — more than most people save by hand.'
      },
      {
        heading: 'When to use it',
        body: 'Use it only for true emergencies. Using it for a vacation or a sale turns a cushion into a trap. If you are tempted to use it for a non-emergency, that is a signal to review your budget. The fund is for emergencies — not for planned expenses, not for wants, not for impulse buys.'
      },
      {
        heading: 'Rebuilding after use',
        body: 'After using your emergency fund, rebuild it before investing more. The fund is the foundation of your financial plan — everything else depends on it. A portfolio without an emergency fund is a plan without a safety net.'
      },
      {
        heading: 'Common mistakes',
        body: 'Keeping it in stocks or crypto, using it for non-emergencies, and never rebuilding it. The fund is for emergencies — it should be safe, accessible, and rebuilt after use. A fund that is never rebuilt is a fund that is slowly drained.'
      },
      {
        heading: 'Putting it together',
        body: 'An emergency fund is the foundation of your financial plan. It is not exciting, but it is essential. Start small, automate the contribution, keep it safe and accessible, and rebuild it after use. The fund is not for growth — it is for protection.'
      }
    ],
    faq: [
      { q: 'What is an emergency fund?', a: 'An emergency fund is cash set aside for unexpected expenses — job loss, medical bills, urgent repairs. It is not for fun money.' },
      { q: 'How much should I have?', a: 'Most planners suggest 3–6 months of essential expenses. A 3-month fund is a good start; a 6-month fund is a strong cushion.' },
      { q: 'Where should I keep it?', a: 'Keep it in a safe, accessible account — not in crypto or stocks. A high-yield savings account is a good fit.' },
      { q: 'When should I use it?', a: 'Use it only for true emergencies. Using it for a vacation or a sale turns a cushion into a trap.' }
    ]
  }
];
