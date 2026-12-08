// Auto insurance guides. Each guide: { id, title, summary, category, minutes, updated, sections, faq }

export const AUTO_GUIDES = [
  {
    id: 'auto-diminished-value',
    title: 'Diminished value after a car accident: the loss most drivers never claim',
    summary: 'A repaired car can still lose market value because of its accident history. Learn how diminished value is measured, who can claim it, and how to ask for it.',
    category: 'auto',
    minutes: 9,
    updated: '2025-06-03',
    sections: [
      {
        heading: 'What diminished value means',
        paragraphs: [
          'Diminished value is the drop in a vehicle\u2019s market value after it has been damaged and properly repaired. A car with a clean repair history is still worth less than an identical car that was never in a crash, because buyers and dealers know about the accident. The loss exists even when the repair is perfect, and it is separate from the cost of fixing the vehicle.',
          'Repair costs and diminished value are different claims. Your collision coverage pays for repairs, minus your deductible. Diminished value is a claim for the lower resale price. Many owners only discover it when they sell or trade in the car, and by then the claim window may have closed.',
        ],
      },
      {
        heading: 'Who can claim it',
        paragraphs: [
          'The right to claim diminished value depends on where the accident happened and who was at fault. In many states, the at-fault driver\u2019s liability insurer is responsible for diminished value, because it is part of the damage the other driver caused. Your own collision policy typically does not pay for diminished value, except in some situations or where a specific endorsement exists.',
          'Rules vary significantly by state. A few states do not allow third-party diminished value claims at all, and others set limits on the vehicle age or mileage. Check your state insurance department guidance, and ask a licensed attorney if the other insurer refuses to discuss the claim.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Suppose a 2021 sedan has a market value of $24,000 before a rear-end collision. The repair costs $5,800 and the car is fixed by a shop that uses original parts. After repair, a valuation report from a recognized service shows the car is worth $19,000 because of the accident history. The diminished value is $5,000.',
          'A claim letter should show the pre-loss value, the post-repair value, the repair invoice, and the valuation method. Some insurers accept a formula used by a specialist, while others use their own appraisal. The gap between the two can be large. Ask which method is used, and request the calculation in writing.',
        ],
      },
      {
        heading: 'How to file a diminished value claim',
        paragraphs: [
          'Start by gathering the repair estimate, final invoice, photos of the damage, and proof of ownership. Keep the repair shop\u2019s record of parts used, especially if the shop replaced structural components, frame parts, or airbags. These details affect how much the car loses value.',
          'Then send a written demand to the at-fault driver\u2019s insurer. State the claim amount, attach the documents, and set a deadline for a response. If the insurer offers a low number, ask for the basis of the offer. Keep every letter and email. If the claim is denied, your state insurance department can explain the complaint process, and a consumer attorney may review the file if the amount is large.',
        ],
      },
      {
        heading: 'Common mistakes that reduce the claim',
        paragraphs: [
          'The first mistake is repairing the car before the claim is documented. Take photos before the work begins, and ask the shop to note the damage and the parts. The second mistake is accepting a settlement for repairs only, because that usually closes the claim for the entire loss. Read any release form before you sign it.',
          'The third mistake is waiting too long. Many states have a time limit for property damage claims, often two to three years, and the clock may start on the date of the accident. Start the process early, even if you are not sure the claim will succeed.',
        ],
      },
      {
        heading: 'When your own policy may help',
        paragraphs: [
          'If the other driver is uninsured, or if the other insurer refuses to pay, your own policy may offer options. Some insurers provide diminished value coverage as an add-on, and some uninsured motorist policies may cover the loss in limited ways. Ask your agent to explain the options before you assume you have none.',
          'For a new car, the loss can be large in the first few years. A diminished value endorsement may be worth comparing against the premium, especially if you plan to sell the car soon. Ask for quotes, and compare the cost with the potential reduction in value after a repaired accident.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need a lawyer to claim diminished value?',
        a: 'Not always. Many people file the claim directly with the other insurer. If the insurer denies the claim or offers an amount far below the valuation, a consumer attorney can review the file. Many offer a free first consultation.',
      },
      {
        q: 'Does diminished value apply to older cars?',
        a: 'It can, but many insurers and some states use age or mileage limits. Very old vehicles may have little market value to lose, so the claim may be small or not allowed.',
      },
      {
        q: 'Will a diminished value claim raise my premium?',
        a: 'If you file on the other driver\u2019s policy and you were not at fault, your premium usually should not change because of that claim. Ask your agent how your insurer treats a not-at-fault claim in your state.',
      },
      {
        q: 'Can I claim diminished value if I was at fault?',
        a: 'Usually not against the other insurer, because the claim depends on another party being responsible. Your own policy may cover it only if you bought a specific endorsement.',
      },
    ],
  },
  {
    id: 'auto-rental-reimbursement-vs-transport',
    title: 'Rental reimbursement vs transportation expense: which one pays for your daily ride',
    summary: 'Two add-ons promise a replacement car after an accident, but they pay in different ways. Here is how each works, what they cost, and which one fits your daily routine.',
    category: 'auto',
    minutes: 8,
    updated: '2025-06-10',
    sections: [
      {
        heading: 'The problem these coverages solve',
        paragraphs: [
          'When your car is in the shop after a covered loss, you still need to get to work, school, and the store. Rental reimbursement and transportation expense coverage are designed to help with that cost. Both are optional add-ons on an auto policy, and both have limits, time periods, and conditions. The names sound similar, but the payment structure is different, so it is worth understanding before a claim.',
          'Some owners assume their collision or comprehensive coverage automatically pays for a rental. In many cases it does not, or it only pays for a basic car for a limited time. Read the declarations page and the endorsement list to see which option you have.',
        ],
      },
      {
        heading: 'How rental reimbursement works',
        paragraphs: [
          'Rental reimbursement usually pays a fixed daily amount for a rental car, up to a maximum number of days or a total dollar limit. For example, a policy might pay $40 per day for up to 30 days, or up to $1,200 total. You rent a car, keep the receipts, and the insurer reimburses you up to the limit.',
          'The benefit is simple, but it can leave gaps. If the rental costs more than the daily limit, you pay the difference. If the repair takes longer than the maximum days, the coverage ends even if the car is still not ready. Check the total cap and the rental class, because some policies only cover a compact car.',
        ],
      },
      {
        heading: 'How transportation expense works',
        paragraphs: [
          'Transportation expense coverage, often written as a transportation expense endorsement, usually pays for reasonable transportation costs while your car is unavailable. Depending on the policy, that can include rideshare, taxis, public transit, or a rental. It is usually paid as a daily amount or a total cap, and it may require receipts for each expense.',
          'The advantage is flexibility. If you do not want a rental, you can use other transport. The disadvantage is that the rules can be less clear, and some insurers pay only for the costs that are directly tied to the loss. Ask how the insurer defines reasonable expenses, and whether a rideshare account counts.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Imagine a driver who commutes 24 miles each day. A collision keeps the car in the shop for 12 days. A rental at $48 per day costs $576 total. Rental reimbursement with a $40 daily cap and a $1,200 total limit would pay $480, and the driver pays $96. Transportation expense with a $35 daily cap for public transit and rideshare might pay $420 for the same period, if the driver uses those services.',
          'The right choice depends on how the car is used. A driver who needs a vehicle every day may prefer rental reimbursement. A driver who can manage with transit or rideshare may prefer transportation expense. Run the numbers for your own commute, the length of a typical repair, and the cost of a rental in your area.',
        ],
      },
      {
        heading: 'Questions to ask before you buy',
        paragraphs: [
          'Ask whether the add-on applies to a collision only or to comprehensive claims too, such as theft or hail. Ask how many days and how much money the coverage pays in total. Ask whether it pays the full rental or only a set daily amount. Ask whether it applies to a total loss, and how long the benefit lasts after the insurer offers a settlement.',
          'Compare the premium with the potential benefit. Many of these add-ons cost a modest amount per year, but the value depends on your daily needs. Get the quote in writing, and keep the endorsement with your policy documents.',
        ],
      },
      {
        heading: 'Making a claim without delays',
        paragraphs: [
          'Ask the repair shop and your insurer to confirm the expected repair time. Keep the rental agreement, receipts, and a log of trips if you use transportation expense. Submit receipts quickly, because many insurers pay on a schedule and may ask for missing paperwork.',
          'If the insurer disputes the rental, ask for the reason in writing. The shop may have caused the delay, or the insurer may be slow with the estimate. Keep notes on phone calls, including names and dates. A clear timeline can make it easier to resolve a dispute.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does rental reimbursement pay if the other driver is at fault?',
        a: 'It may, if the at-fault driver\u2019s insurer accepts liability for the loss of use. You may need to make the request to that insurer and keep receipts for the rental.',
      },
      {
        q: 'Can I use both benefits on the same claim?',
        a: 'Some policies allow both, but many limit total payments. Read the endorsement wording and ask the insurer whether the two benefits can be combined.',
      },
      {
        q: 'What if I need a larger car than the policy allows?',
        a: 'You may pay the difference yourself. Ask the insurer to confirm the rental class covered by the policy before you sign the rental agreement.',
      },
      {
        q: 'Do these coverages apply to a stolen car?',
        a: 'Often they do, if the policy includes theft as a covered loss and the endorsement applies to comprehensive claims. Confirm this in the policy wording before you need it.',
      },
    ],
  },
  {
    id: 'auto-gap-insurance-leases',
    title: 'Gap insurance on a leased or financed car: what it pays and what it leaves out',
    summary: 'If you owe more on a car than it is worth, a total loss can leave you with a bill. Gap insurance can cover the difference, but only within clear limits.',
    category: 'auto',
    minutes: 8,
    updated: '2025-06-17',
    sections: [
      {
        heading: 'Why the gap exists',
        paragraphs: [
          'A new car loses value quickly in its first years. A loan or lease balance usually falls more slowly, especially if the down payment was small or the loan term is long. If the car is totaled or stolen, the auto insurer pays the actual cash value of the vehicle at the time of loss, which is its market value minus depreciation. If the balance owed is higher than that payout, the difference is the gap.',
          'For example, a car may have a payoff of $28,000 and an actual cash value of $22,000 after a crash. The insurer pays $22,000, minus your deductible. You still owe the lender the remaining amount, unless gap coverage or a similar protection applies.',
        ],
      },
      {
        heading: 'What gap insurance pays',
        paragraphs: [
          'Gap insurance generally pays the difference between the actual cash value paid by your auto policy and the remaining balance on the loan or lease. Some versions also cover the deductible, and some cover unpaid lease charges or early termination fees. The exact terms depend on the contract, so read the definition of "loss" and "amount owed" carefully.',
          'Gap insurance is usually written for a specific vehicle and loan. It typically applies only to a total loss, not to a repair. It also may not apply if you miss payments, if the loan is refinanced, or if the car is modified in ways the contract excludes.',
        ],
      },
      {
        heading: 'Where you can buy it',
        paragraphs: [
          'Gap protection can be bought from the auto insurer, from the dealer, or through a lender. The price and terms vary. Dealer products are often sold as a one-time fee added to the loan, which means you pay interest on it. Insurer-based gap coverage is often added to the auto policy as a yearly premium. Compare the total cost, not only the monthly payment.',
          'You may not need gap coverage if you made a large down payment, if the loan term is short, or if the car holds its value well. Calculate the balance and the expected value each year. Once the balance is below the value of the car, the coverage may no longer be useful.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Take a leased car with a remaining balance of $31,500 and a market value of $26,000. The auto policy pays $26,000, minus a $1,000 deductible, so $25,000 is paid. The remaining amount owed is $6,500. A gap policy with a $5,000 limit would pay that difference up to its limit, which leaves $1,500 for the driver, depending on the contract.',
          'If the gap policy also covers the deductible, the payment could be higher. If it has no limit or a higher limit, the lease may be fully covered. Always confirm the maximum payout and any exclusions in writing, and ask the lender for a payoff statement on the date of loss.',
        ],
      },
      {
        heading: 'What it often leaves out',
        paragraphs: [
          'Gap insurance does not usually cover missed payments, past-due amounts, late fees, or negative equity that you rolled into a new loan from an earlier car. It may also exclude damage caused by intentional acts, racing, or use that the policy does not allow. If the auto policy lapses, gap coverage may not respond.',
          'Keep the auto insurance active and make payments on time. Ask the lender for the payoff amount each year if you are unsure of the balance. Keep the gap contract with the loan documents, and send any changes to the insurer.',
        ],
      },
      {
        heading: 'How to decide',
        paragraphs: [
          'Start by finding the payoff amount and the current value of the car. Subtract the value from the payoff. If the difference is large, gap coverage may be worth considering. Compare the cost with a few insurers, and read the exclusions before you buy. Ask whether the coverage can be cancelled for a refund if you pay off the loan early.',
          'Keep a simple note with the loan balance, the contract number, and the insurer\u2019s contact details. A quick check every year can show when the coverage is no longer needed.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is gap insurance required for a lease?',
        a: 'Many lessors require gap protection or a similar product, but requirements vary. Check your lease agreement to see whether gap is required and whether it must come from a specific provider.',
      },
      {
        q: 'Can I cancel gap insurance and get a refund?',
        a: 'Sometimes. Refund rules depend on the product and the contract. Insurer-based policies often allow cancellation with a prorated refund. Dealer products may have a different process.',
      },
      {
        q: 'Does gap insurance cover a repair?',
        a: 'Usually not. Gap coverage typically applies only to a total loss or theft that is not recovered. Repairs are handled by your collision coverage.',
      },
      {
        q: 'What if I refinance the loan?',
        a: 'Gap coverage may end when the original loan is paid off. Ask the new lender and insurer whether the coverage can continue for the new balance.',
      },
    ],
  },
  {
    id: 'auto-rideshare-coverage-periods',
    title: 'Rideshare driving and insurance: the three periods that decide who pays',
    summary: 'Personal auto policies often exclude rideshare driving. Learn the three app periods, what each one means for coverage, and how to close the gap.',
    category: 'auto',
    minutes: 9,
    updated: '2025-06-24',
    sections: [
      {
        heading: 'Why rideshare changes the insurance picture',
        paragraphs: [
          'A personal auto policy is written for private use. Many policies exclude or restrict coverage when a car is used to carry paying passengers, or to deliver goods through an app. Drivers sometimes assume that the rideshare company\u2019s coverage fills every gap, but that coverage applies only during certain periods, and it may not cover your own car in every situation.',
          'The rules depend on what the driver is doing in the app and on whether a passenger is in the car. That is why the periods matter. Each period can have different liability and physical damage limits.',
        ],
      },
      {
        heading: 'The three periods',
        paragraphs: [
          'Period 1 is when the app is on but you have not accepted a request. You are available for rides, but no passenger is being carried. Coverage here is often limited, and some policies exclude it entirely. Period 2 begins when you accept a request and drive to pick up the passenger. Coverage is usually higher during this time, but the limits can differ by company and region. Period 3 is when the passenger is in the car, until the trip ends. This is typically the period with the highest coverage.',
          'Exact limits change by company and region, and they are set out in the rideshare company\u2019s insurance terms. Read those terms for your city, and do not rely on a general summary. Some limits are stated as liability amounts, while physical damage coverage may depend on whether your car has its own collision coverage.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Imagine a driver logs on at 6 a.m. and waits for a request for 40 minutes. A request arrives, and the driver drives 6 minutes to the pickup point. The passenger is in the car for 20 minutes. Then the driver waits again. If an accident happens during the 40-minute wait, the driver\u2019s personal policy may refuse the claim, and the app\u2019s coverage may be limited. If the accident happens during the pickup, the app\u2019s coverage may apply, with different limits. If the accident happens with the passenger in the car, the full coverage typically applies.',
          'The key lesson is that the time spent waiting can be as important as the time with a passenger. Keep a record of the app status, because the insurer may ask when the accident occurred.',
        ],
      },
      {
        heading: 'Ask for a rideshare endorsement',
        paragraphs: [
          'Many insurers offer a rideshare endorsement or a separate policy that covers periods 1 through 3, with clearer rules and sometimes higher limits. Ask your agent whether they offer this coverage in your area, and what it costs compared with your current policy. Share the apps you drive for and the hours you work, because the premium depends on the risk.',
          'If you drive for several apps, make sure the endorsement covers all of them. Some policies only cover one brand, and some exclude delivery work entirely. Get the answer in writing before you start driving.',
        ],
      },
      {
        heading: 'Protect your car and your finances',
        paragraphs: [
          'Check whether your car is still covered for collision and comprehensive. If you have a loan, the lender may require physical damage coverage at all times. Keep the car well maintained, and keep records of trips, mileage, and app activity, because they help in a dispute. Tax reporting can also matter, so ask a tax professional how rideshare income should be handled.',
          'Also check your health and disability insurance. Rideshare income may not be covered by a workers\u2019 compensation policy, so injuries may fall on your own health plan. Ask whether your health plan covers accidents that occur while you are working for an app.',
        ],
      },
      {
        heading: 'A short checklist',
        paragraphs: [
          'Find the rideshare company\u2019s insurance terms for your city. Tell your personal insurer that you drive for an app. Ask about a rideshare endorsement and compare its premium. Record the app status during each trip. Keep a copy of your policy and the endorsement in your car. Review the coverage whenever you change apps, cities, or working hours.',
        ],
      },
    ],
    faq: [
      {
        q: 'Will my personal insurer cancel my policy if I drive for an app?',
        a: 'It can. Some insurers exclude rideshare driving or non-disclosure can lead to claim denial. Tell your insurer what you do so the policy reflects the risk.',
      },
      {
        q: 'Does the app cover my car if it is damaged while I am waiting?',
        a: 'That depends on the company and the period. Coverage during waiting time is often limited, so do not assume the app will pay for your car in every case.',
      },
      {
        q: 'Is food delivery covered the same way?',
        a: 'Delivery is often treated differently from passenger trips, and the coverage periods and limits can change. Check the delivery company\u2019s terms and ask your insurer about delivery specifically.',
      },
      {
        q: 'Do I need a commercial policy?',
        a: 'Not always. Many drivers use a rideshare endorsement, while full-time drivers may need a commercial auto policy. Discuss your hours and income level with a licensed agent.',
      },
    ],
  },
];
