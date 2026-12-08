// Life insurance guides. Each guide: { id, title, summary, category, minutes, updated, sections, faq }

export const LIFE_GUIDES = [
  {
    id: 'life-ad-and-d-vs-term-life',
    title: 'Accidental death insurance vs life insurance: why AD&D pays far less than people expect',
    summary: 'AD&D pays only for certain accidental deaths and often at a small amount. Learn how it differs from term life, what it excludes, and how to decide.',
    category: 'life',
    minutes: 9,
    updated: '2025-06-04',
    sections: [
      {
        heading: 'Two products that sound alike',
        paragraphs: [
          'Life insurance pays a benefit when the insured person dies from any cause that the policy covers, usually including illness, as long as the policy is in force and the terms are met. Accidental death and dismemberment insurance, called AD&D, pays only when death or a serious injury is caused by an accident, and only for a limited list of events. It is often sold as a cheap add-on, sometimes through a credit card, bank, or employer.',
          'The confusion is understandable because both products pay a lump sum to a beneficiary. The difference is the cause of death. Heart disease, cancer, stroke, and most natural causes are not covered by AD&D, even though they are the most common causes of death.',
        ],
      },
      {
        heading: 'What AD&D usually excludes',
        paragraphs: [
          'Most AD&D policies exclude death from illness, suicide within a set period after the policy starts, war, acts committed while intoxicated, and some high-risk activities. They may also exclude death that occurs more than a certain number of days after the accident. Many policies have a benefit reduction for injuries that do not result in death, and the payment for loss of a limb or sight can be a percentage of the full amount.',
          'Read the exclusions and the schedule of benefits. The schedule shows how much is paid for each type of loss. A policy with a $100,000 death benefit may pay only a fraction of that amount for a serious but non-fatal injury.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Imagine two families with a parent who dies in a heart attack while working in the garden. The AD&D policy pays nothing, because the cause was not an accident. A term life policy with a $300,000 benefit pays the full amount, provided the policy was in force and not in its contestability period with a valid claim issue.',
          'Now consider a car accident that causes death. Both policies may pay, but the AD&D policy might pay only its listed amount, perhaps $100,000, while the term policy pays $300,000. The gap is clear: AD&D is useful as an extra layer, not as a replacement for life insurance.',
        ],
      },
      {
        heading: 'Why AD&D is often sold',
        paragraphs: [
          'AD&D is inexpensive, easy to buy, and sometimes offered at checkout or in a bundle. Those features make it attractive, but they also make it easy to overestimate. Many buyers think they have "life insurance" when they only have accident coverage. The sales pitch may focus on the price rather than the list of exclusions.',
          'A workplace AD&D benefit may be paired with group life insurance. If so, check how much each benefit pays, who the beneficiary is, and whether the benefits end when you leave the job.',
        ],
      },
      {
        heading: 'How to decide what you need',
        paragraphs: [
          'Start with the purpose of the coverage. If your income supports a family, a mortgage, or college costs, a term life policy usually provides broader protection. Estimate how much income would need to be replaced for the years your family would depend on it, and subtract assets that are already available. Then compare quotes for term life at that amount.',
          'AD&D can be a useful supplement for people with significant accident risk, such as those who work in certain trades or travel often. Use it to add to a term life policy, not as the only protection. Ask an agent to show a side-by-side comparison of the two benefits.',
        ],
      },
      {
        heading: 'Questions to ask before you buy',
        paragraphs: [
          'Ask what causes of death are excluded, and whether suicide, illness, or intoxication are covered. Ask how long the policy takes to pay after a claim, and what documents are required. Ask whether the benefit decreases with age, which some policies do. Ask whether the coverage is guaranteed or can be cancelled by the insurer.',
          'Keep a copy of the schedule of benefits, the beneficiary designation, and the policy number in a safe place that your family can access. A policy that no one can find is not much help.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does AD&D pay if I die in a car crash while driving drunk?',
        a: 'Many policies exclude losses caused by intoxication. Read the exclusion wording, because the rule depends on the policy and the blood alcohol level.',
      },
      {
        q: 'Is AD&D through my employer taxed?',
        a: 'Tax treatment depends on who pays the premium and how the benefit is paid. Ask your employer or a tax adviser for guidance on your specific plan.',
      },
      {
        q: 'Can AD&D replace term life insurance?',
        a: 'For most families, no. AD&D covers only accidental death and specific injuries. Term life covers death from most causes during the term, so it is usually the core protection.',
      },
      {
        q: 'Does a credit card AD&D benefit count as life insurance?',
        a: 'It is accident coverage, usually with a low limit, and it often has strict conditions. It is not a substitute for life insurance and may end if the card is closed.',
      },
    ],
  },
  {
    id: 'life-beneficiary-beats-will',
    title: 'Why your life insurance beneficiary can override your will',
    summary: 'A life insurance payout usually goes to the named beneficiary, not the person in your will. Learn how beneficiary designations work and why they need regular review.',
    category: 'life',
    minutes: 8,
    updated: '2025-06-11',
    sections: [
      {
        heading: 'The rule most people miss',
        paragraphs: [
          'A life insurance death benefit is generally paid directly to the beneficiary named on the policy. The payout does not usually pass through your will, and your will cannot change it unless the beneficiary designation itself is updated. This is true even if your will says something different. If the policy names your former spouse, that person may receive the money, depending on the state law and the policy wording.',
          'The same rule applies to retirement accounts, many bank accounts with a payable-on-death name, and some investment accounts. Together these assets can make up a large share of an estate, and they often bypass probate, the court process for settling a will.',
        ],
      },
      {
        heading: 'Primary and contingent beneficiaries',
        paragraphs: [
          'A primary beneficiary is the first person to receive the benefit. A contingent beneficiary receives it only if the primary beneficiary has died before you or cannot be found. Many policies have no contingent beneficiary, and if the primary beneficiary dies first, the payout may go to the insured\u2019s estate. That can delay payment and expose the money to creditors and probate costs.',
          'Name specific people rather than general terms like "my children" when possible. If you name minors, check whether the insurer will pay them directly or require a guardian or trust. Many insurers pay a minor through a court-supervised arrangement, which can add time and cost.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Imagine a person with a $250,000 term policy. The beneficiary is a former spouse, added years ago. The will leaves everything to a current spouse and children. When the insured dies, the insurer pays the former spouse, because the beneficiary form controls. The current spouse and children receive only the assets that were in the estate. The family may spend time and money in court trying to recover the payment, and the outcome depends on the state law and the timing of the designation.',
          'The fix is simple: update the beneficiary form after any major life event, such as marriage, divorce, birth, or death. Confirm the change in writing from the insurer, and keep a copy of the confirmation.',
        ],
      },
      {
        heading: 'Keep your will and designations aligned',
        paragraphs: [
          'Review each policy and account every year, or after any major change. List every asset that has a beneficiary, including life insurance, retirement accounts, annuities, and payable-on-death bank or brokerage accounts. Compare each name with your will and your current wishes. If your will and the beneficiary forms disagree, the forms usually win.',
          'A will is still important for property without a beneficiary, for naming a guardian for minor children, and for appointing an executor. Discuss the overall plan with an estate attorney, especially if you have blended families, business interests, or complex trusts.',
        ],
      },
      {
        heading: 'What to do after a death',
        paragraphs: [
          'Contact the insurer as soon as possible, and ask for a claim form and a list of required documents. The usual items include a certified death certificate and the claimant\u2019s identification. Keep copies of everything, and ask how long the claim will take. Most life claims are paid within a reasonable period, but delays can happen if the records are incomplete.',
          'If you are the beneficiary and are unsure of your rights, ask the insurer for the policy number and the beneficiary designation on file. If the form appears wrong or outdated, seek advice from a licensed attorney, because the answer depends on the state and the facts.',
        ],
      },
      {
        heading: 'Quick checklist',
        paragraphs: [
          'Find every beneficiary designation. Name a primary and a contingent beneficiary. Avoid naming a minor directly without a plan. Update forms after major life events. Confirm changes in writing. Share the location of your policies with a trusted person. Review the whole plan with an attorney or financial adviser when your situation changes.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can my will change my life insurance beneficiary?',
        a: 'Generally no. The beneficiary is set by the policy form, so you need to update the form with the insurer. Some states have rules about divorce that may affect a former spouse\u2019s status, so check local law.',
      },
      {
        q: 'Is life insurance paid to the estate if there is no beneficiary?',
        a: 'It may be. In that case the payout can become part of the estate and go through probate, which can add delay and cost.',
      },
      {
        q: 'Are life insurance payouts taxed?',
        a: 'In most cases the death benefit is not subject to federal income tax for the beneficiary, but there are exceptions, such as transfers for value or certain employer arrangements. Ask a tax professional for your situation.',
      },
      {
        q: 'Can I name a trust as beneficiary?',
        a: 'Yes, and many people do so for minors or for control over how the money is used. A trust needs to be set up properly, so work with an attorney.',
      },
    ],
  },
  {
    id: 'life-contestability-period',
    title: 'The contestability period: why a life insurer can review a claim in the first two years',
    summary: 'Most life policies allow an insurer to review a death claim during the first two years. Learn what triggers a review, what it means for beneficiaries, and how to prevent problems.',
    category: 'life',
    minutes: 8,
    updated: '2025-06-18',
    sections: [
      {
        heading: 'What the contestability period is',
        paragraphs: [
          'The contestability period is a time after a life policy is issued, usually the first two years, during which the insurer may investigate the application if the insured dies. The insurer can ask whether the answers on the application were true and complete. If it finds a material misstatement, it may deny the claim or adjust the payment, depending on the facts and state law.',
          'After the period ends, most policies can no longer be challenged on the basis of application mistakes, except in cases of fraud. The rule protects insurers against people who lie about their health to get coverage quickly before a death. It is not meant to penalize honest mistakes that did not affect the decision to insure.',
        ],
      },
      {
        heading: 'What counts as a material misstatement',
        paragraphs: [
          'A material misstatement is a false or incomplete answer that would have changed the insurer\u2019s decision or the premium. Examples include failing to disclose a recent cancer diagnosis, a heart condition, a serious medication use, or a dangerous hobby. A minor error, such as a wrong birth date that does not change the risk class, is often corrected rather than causing a denial.',
          'Insurers usually review medical records, pharmacy records, and sometimes the application itself. The investigation can take weeks or months, and the claim may be delayed while the review continues.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Consider a person who buys a $500,000 term policy at age 50. On the application, the person does not mention a heart procedure from eighteen months earlier. The insured dies in month twenty of the policy. The insurer finds the procedure in the medical records and concludes it would have changed the premium. Depending on the policy and state law, the insurer may refuse to pay the full benefit, or it may pay an amount based on the premium that would have been charged. The beneficiary may receive a smaller payout or a refund of premiums, depending on the terms.',
          'This example shows why full disclosure matters. An honest answer might have led to a higher premium or a different policy, but it would have protected the claim.',
        ],
      },
      {
        heading: 'How to protect the beneficiary',
        paragraphs: [
          'Answer every question on the application completely and accurately. If you are unsure whether something is relevant, disclose it and let the insurer decide. Keep copies of your application, medical summaries, and any letters from your doctor about your health. Share the policy number with your beneficiary, and tell them that the claim may be reviewed during the first two years.',
          'If you are a beneficiary and the insurer requests records, respond promptly and completely. Ask for the reason for the review in writing, and ask how long the review is expected to take. Consider a licensed attorney if the insurer denies the claim or proposes a reduced payment.',
        ],
      },
      {
        heading: 'Suicide and other exclusions',
        paragraphs: [
          'Many life policies also exclude suicide during the first one or two years after the policy is issued. The exact period is set in the policy. After that, the death benefit is usually payable. These exclusions are separate from the contestability period, but they follow a similar logic: they prevent a policy from being bought just before a planned death.',
          'Read the exclusion section of the policy and ask the agent to explain it in plain words. Do not assume the rule is the same as for other insurers.',
        ],
      },
      {
        heading: 'What to do when you apply',
        paragraphs: [
          'Tell the agent about every doctor visit, test, medication, and diagnosis in the past several years. Ask whether the insurer will request an attending physician statement or a paramedical exam. Keep the appointment notes and test results together. If the application process takes time, ask whether an accelerated underwriting process is available, and what information it requires.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does the contestability period apply to my policy?',
        a: 'Most individual policies include one, usually for two years. Check the policy wording or ask the insurer for the date when the period ends.',
      },
      {
        q: 'Can the insurer cancel my policy during the contestability period?',
        a: 'It may cancel or rescind a policy if it finds a material misstatement and the state rules allow it. Premiums may be refunded in that case. Ask how the process works before you apply.',
      },
      {
        q: 'Does a claim review mean the insurer thinks there is fraud?',
        a: 'Not necessarily. Insurers review many claims during this period as a routine step. A review is not an accusation, but it does mean the claim may take longer.',
      },
      {
        q: 'What happens after the two years pass?',
        a: 'In most cases the insurer can no longer contest the policy for misstatements, except in cases of fraud. The beneficiary should still keep the policy papers and the claim documents.',
      },
    ],
  },
  {
    id: 'life-term-conversion-privilege',
    title: 'The term conversion privilege: how to turn temporary life cover into lifelong protection',
    summary: 'Some term life policies can be converted to permanent coverage without a new medical exam. Learn how the conversion window works and when it is worth using.',
    category: 'life',
    minutes: 8,
    updated: '2025-06-25',
    sections: [
      {
        heading: 'What a conversion privilege is',
        paragraphs: [
          'A term life policy covers you for a fixed period, such as 10, 20, or 30 years. When the term ends, the coverage stops unless it is renewed or converted. A conversion privilege lets you change the term policy into a permanent policy, such as whole life or universal life, without a new medical exam. That matters because your health may have changed since you first bought the policy, and a new application could be declined or rated higher.',
          'Not every term policy includes conversion, and the rules vary. Some allow conversion only during the first part of the term, and some require that you convert to a specific product. Check the policy before you assume the option exists.',
        ],
      },
      {
        heading: 'The conversion window',
        paragraphs: [
          'Most policies set a deadline, often a number of years after issue or a specific age. For example, a policy may allow conversion until age 65 or until the end of the 20th policy year. After the deadline, the option ends. Some insurers also allow conversion only within a set period after a notice, so read the timeline carefully.',
          'Mark the conversion deadline on your calendar. If you are planning a large life change, such as retirement or a business sale, review the window early. A missed deadline can leave you without a path to permanent cover.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Imagine a 40-year-old with a $400,000 level term policy that ends at age 60. At 52, the person is diagnosed with a condition that would make a new policy expensive or impossible. The term policy includes a conversion option until age 65. The person converts $400,000 of coverage into a permanent policy. The premium is higher than the term premium, but the coverage continues for life, and no new underwriting is required.',
          'The cost of conversion can be substantial. Permanent premiums are usually much higher than term premiums at the same age, and they may include a cash value component. Compare the converted premium with a new quote, if you are still insurable, before deciding.',
        ],
      },
      {
        heading: 'Partial conversion and other options',
        paragraphs: [
          'Some policies allow partial conversion, which lets you convert only part of the coverage. That can be useful if you need lifelong cover for estate planning but can drop the rest. Other options may include renewing the term at a higher premium, which is often very expensive in later years, or buying a new policy if you are still healthy.',
          'Ask the insurer for a conversion illustration. It should show the premium, the death benefit, and any cash value at several ages. Use it to compare the options with your budget and your long-term plan.',
        ],
      },
      {
        heading: 'Questions to ask your agent',
        paragraphs: [
          'Ask whether the policy includes a conversion privilege, and when it ends. Ask what products you can convert into, and whether partial conversion is allowed. Ask what the premium would be at your current age, and whether any rating changes apply. Ask for everything in writing, including the deadline and the form you must sign.',
          'Keep the policy documents with your financial records. If you plan to convert, submit the request before the deadline and confirm that the insurer received it.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does conversion require a medical exam?',
        a: 'Usually not, which is the main benefit. Some insurers may ask for updated information, but the new policy is typically issued without new underwriting.',
      },
      {
        q: 'Can I convert after the term ends?',
        a: 'Only if the policy allows it. Most conversion windows close before the term ends, so check the deadline in the policy.',
      },
      {
        q: 'Is a converted policy more expensive?',
        a: 'Generally yes. Permanent coverage costs more than term coverage at the same age, but the premium may be stable for the life of the policy, depending on the product.',
      },
      {
        q: 'Will converting affect my existing term coverage?',
        a: 'Converting usually replaces the term policy with the new permanent policy. Confirm the effective date and the coverage amount before you cancel anything.',
      },
    ],
  },
];
