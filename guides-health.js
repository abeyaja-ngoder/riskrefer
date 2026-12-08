// Health insurance guides. Each guide: { id, title, summary, category, minutes, updated, sections, faq }

export const HEALTH_GUIDES = [
  {
    id: 'health-reading-an-eob',
    title: 'How to read an Explanation of Benefits: the statement that is not a bill',
    summary: 'An Explanation of Benefits lists what your plan paid and what you may owe. Learn each column, spot errors, and know when to call your insurer.',
    category: 'health',
    minutes: 9,
    updated: '2025-06-02',
    sections: [
      {
        heading: 'What an EOB is and is not',
        paragraphs: [
          'An Explanation of Benefits, usually called an EOB, is a statement your health plan sends after it processes a claim. It shows the services billed by a provider, the amount the plan allowed, what the plan paid, and what may be your responsibility. It is not a bill. The provider\u2019s bill, which may come later, is the document you pay. Many people throw EOBs away because they look like paperwork, then receive a bill they do not understand.',
          'Keep EOBs until the matching provider bill is paid and the claim is closed. They are your best record of what happened and why you owe a certain amount. If you use a flexible spending account or a health savings account, the EOB may also help you track eligible expenses.',
        ],
      },
      {
        heading: 'The columns that matter',
        paragraphs: [
          'Start with the service date, the provider name, and the description of service. Next look at the billed amount, which is the provider\u2019s full charge. The allowed amount is the price the plan agreed to pay, and it is often much lower than the billed amount, especially for in-network providers. The plan paid amount is what the insurer sent to the provider. The patient responsibility amount is what the plan says you may owe, which may include a copayment, coinsurance, or a deductible.',
          'Look at the claim status and the remark codes. Codes explain why a service was reduced or denied. They are short and sometimes technical, but the plan usually lists a short explanation. If a code is unclear, call the number on the EOB and ask for the meaning in plain words.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Suppose a specialist bills $450 for a follow-up visit. The plan\u2019s allowed amount for that visit is $180, because the specialist is in network. The plan pays $144, which is 80 percent of the allowed amount after the deductible has been met. The patient responsibility is $36. If the same visit happened out of network, the plan might allow a different amount, and you could owe a larger share.',
          'Now compare the numbers with the bill. If the provider bills you $450 instead of $36, call the provider and ask for the adjustment. In-network providers generally must accept the allowed amount as the full payment, though rules differ for out-of-network care and certain emergencies. Keep the EOB open while you call, so you can read the claim number and allowed amount.',
        ],
      },
      {
        heading: 'Spot the common errors',
        paragraphs: [
          'Check that the dates, the provider name, and the services match your visit. Look for duplicate charges, such as two lab tests for one blood draw. Confirm that the deductible and copayment match your plan\u2019s terms. If a service appears that you did not receive, report it, because it may be a billing error or a sign that someone used your insurance card.',
          'Check the network status of the provider. A provider who was in network on the date of service but is listed as out of network on the EOB may be a sign of a processing mistake. Ask the insurer to correct it and confirm the new amounts in writing.',
        ],
      },
      {
        heading: 'What to do when the numbers look wrong',
        paragraphs: [
          'Start by calling the plan\u2019s member services number on the EOB. Ask them to explain each line you do not understand. If a line seems wrong, ask for a reprocessing or an appeal, depending on the issue. Write down the date, the representative\u2019s name, and a reference number for each call.',
          'If the provider sends a bill that does not match the EOB, call the billing office. Give them the claim number and the allowed amount. Ask for a written statement that shows the adjustment. Keep the statements together, and do not pay a bill that conflicts with the EOB until the discrepancy is resolved.',
        ],
      },
      {
        heading: 'A simple habit that saves money',
        paragraphs: [
          'Create a folder, either paper or digital, for each family member. File each EOB with the matching provider bill and a note of any phone call. When a bill arrives, compare it with the EOB within a week. Most billing errors are easier to fix when the visit is recent. A short review each month can prevent unexpected charges and make tax and benefit records easier to manage.',
        ],
      },
    ],
    faq: [
      {
        q: 'Why does my EOB say I owe nothing, but I got a bill?',
        a: 'The provider may have billed for a service that was not covered, or the claim may still be processing. Compare the bill with the EOB and call the provider and the plan to confirm the amount.',
      },
      {
        q: 'Is the patient responsibility amount always the final price?',
        a: 'Not always. It can change if the claim is reprocessed, if the provider bills differently, or if a service is later denied. Treat it as an estimate until the claim is closed.',
      },
      {
        q: 'Do I need an EOB to file a tax deduction or FSA claim?',
        a: 'An EOB can help, but you may also need the provider\u2019s receipt or statement. Check the rules for your account or tax filing, and keep both documents.',
      },
      {
        q: 'How long should I keep EOBs?',
        a: 'Keep them until the claim is fully paid and the account is closed, and keep records for at least the period your tax rules or plan rules require. A common practice is to keep them for several years.',
      },
    ],
  },
  {
    id: 'health-prior-authorization-appeal',
    title: 'Prior authorization denied: a step-by-step appeal plan that actually works',
    summary: 'A denied prior authorization is not always the final answer. Learn why requests fail, how to build a strong appeal, and what deadlines to track.',
    category: 'health',
    minutes: 10,
    updated: '2025-06-09',
    sections: [
      {
        heading: 'What prior authorization is',
        paragraphs: [
          'Prior authorization is a plan\u2019s review before it agrees to pay for certain services, medicines, or procedures. Your doctor submits clinical information, and the plan decides whether the treatment meets its coverage rules. The review can be quick for routine requests and slow for complex ones. It is common for imaging, surgery, specialty drugs, and some hospital stays.',
          'A denial does not mean the treatment is wrong. It means the plan did not find enough support in the information it received, or that the request did not match its rules. Many denials are reversed on appeal, especially when the doctor adds clearer clinical details.',
        ],
      },
      {
        heading: 'Why requests get denied',
        paragraphs: [
          'The most common reasons are missing documents, an incomplete diagnosis code, a treatment that the plan considers not medically necessary, or a request for a service that requires a step-therapy process first. For example, a plan may want you to try a lower-cost medicine before it approves a higher-cost one. The denial letter should list the reason, and that reason is the starting point for your appeal.',
          'Read the denial letter carefully. Look for the specific criteria used, the policy name, and the date. If the letter is vague, ask the plan to provide the clinical criteria it used. You have a right to that information in most cases.',
        ],
      },
      {
        heading: 'Build the appeal in four parts',
        paragraphs: [
          'A strong appeal has four parts: the denial letter, a letter of medical necessity from your doctor, supporting records, and a clear summary of why the treatment is needed. The letter from your doctor should describe your diagnosis, the treatments already tried, the results, and why the requested service is the next appropriate step. Use specific facts, such as dates, test results, and failed therapies.',
          'Your own letter can help too. Explain the timeline, how the condition affects daily life, and any mistake the plan made. Keep it short and organized. Attach copies, never originals, and keep a complete copy of everything you send.',
        ],
      },
      {
        heading: 'A worked example with a timeline',
        paragraphs: [
          'Imagine a patient with chronic back pain whose doctor requests an advanced imaging study. The plan denies the request, saying conservative treatment was not documented. The patient\u2019s file shows six weeks of physical therapy and two prescription courses, but those records were not sent with the original request. The doctor adds the therapy notes and a letter explaining the neurological symptoms. The appeal is approved within the expected review period, and the scan is scheduled.',
          'The lesson is that the missing records often matter more than the medical argument. Check whether the plan had everything it needed before you assume it will change its decision.',
        ],
      },
      {
        heading: 'Know your deadlines and levels',
        paragraphs: [
          'Health plans usually have an internal appeal process with a deadline, often 180 days from the denial for many employer plans, though the rule varies. Expedited appeals are available when waiting could seriously harm your health. After an internal denial, you may have the right to an external review by an independent reviewer. The denial letter should list these steps and the deadlines.',
          'Calendar every deadline the day you receive the denial. Ask for a written decision, and keep the date of each call. If you miss a deadline, ask the plan whether an exception applies, but do not assume it will.',
        ],
      },
      {
        heading: 'When to get outside help',
        paragraphs: [
          'Ask your state insurance department for help if the plan does not respond or if the appeal is denied and you believe the decision was wrong. Many states have consumer assistance programs that review complaints at no cost. A patient advocate or a lawyer who handles health claims may be useful for high-cost treatment, but many cases are won with a complete appeal and a doctor\u2019s support.',
          'Keep the focus on the medical need. A calm, specific appeal with the right records is more persuasive than a long complaint about the plan.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can my doctor appeal for me?',
        a: 'Often yes. Many plans allow the provider to appeal on your behalf, but you may need to sign an authorized representative form. Ask the plan what it requires.',
      },
      {
        q: 'Does an appeal guarantee approval?',
        a: 'No. An appeal improves your chance when the record is complete and the reason for denial can be addressed. If the plan denies it again, you may have the right to an external review.',
      },
      {
        q: 'Can I start treatment while the appeal is pending?',
        a: 'You may be able to, but you may be responsible for the cost if the appeal fails. Ask the plan and the provider about the financial risk before you begin.',
      },
      {
        q: 'What if the treatment is urgent?',
        a: 'Ask for an expedited review. Your doctor can usually request one by explaining that the standard timeline could seriously jeopardize your health. Emergency care is handled under separate rules.',
      },
    ],
  },
  {
    id: 'health-coordination-of-benefits',
    title: 'Coordination of benefits: what happens when two health plans cover you',
    summary: 'If you have two health plans, they may split the bill under coordination of benefits rules. Learn which plan pays first and how to avoid overpayment.',
    category: 'health',
    minutes: 8,
    updated: '2025-06-16',
    sections: [
      {
        heading: 'What coordination of benefits means',
        paragraphs: [
          'Coordination of benefits, often called COB, is the process that decides how two or more health plans share the cost of your care. Without it, you could be paid more than the actual cost, which is not allowed. Most group plans include COB rules, and the rules apply when you are covered by more than one plan, such as an employer plan and a spouse\u2019s plan.',
          'COB does not change the services you can receive. It changes which insurer is primary and which is secondary, and how much each plan pays. The result is usually a lower out-of-pocket cost for you, but only if both claims are filed correctly.',
        ],
      },
      {
        heading: 'Which plan pays first',
        paragraphs: [
          'Many states and plans use the birthday rule for dependent children. The parent whose birthday falls earlier in the calendar year is generally the primary plan for the child. If the parents are divorced, a court order may set the primary plan. Some plans follow the rule that the plan covering the employee directly is primary over a plan covering the person as a dependent.',
          'For adults, the order often depends on the plan type. Retiree coverage, Medicare, and some government programs have special rules. Check each plan\u2019s COB section, and ask the insurer to confirm which plan is primary for your situation.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Suppose a surgical bill is $10,000, and the allowed amount is $7,000. The primary plan pays 80 percent of the allowed amount, which is $5,600. The secondary plan then looks at the remaining balance. Under a standard COB method, the secondary plan may pay up to its own normal benefit, but it will not pay more than the allowed amount in total. If the secondary plan would normally pay 80 percent, it may pay the remaining $1,120 of the allowed amount, leaving you with a small balance, depending on the method used.',
          'Different methods, such as traditional, standard, or non-duplication, can produce very different results. Ask each plan which method applies, and request the calculation in writing.',
        ],
      },
      {
        heading: 'How to file correctly',
        paragraphs: [
          'Tell both plans that you have other coverage. Provide the name, address, and member number for the other plan, and ask each insurer to update its records. When a provider bills, send the primary EOB to the secondary plan with the claim. Many secondary plans require the primary EOB before they will process a claim.',
          'Keep copies of everything. If a claim is rejected, ask the plan to explain why, and confirm whether the primary claim must be resubmitted. Some delays happen when the records do not match, so check names, dates, and member IDs before you send anything.',
        ],
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The most common mistake is failing to register the second plan. Without the information, the primary plan may pay as if it were the only coverage, and you may receive a larger bill later. Another mistake is assuming that the secondary plan will pay the entire remaining balance. Secondary plans usually pay only up to their normal benefit.',
          'A third mistake is ignoring a notice. If a plan sends a COB questionnaire, complete it promptly. A missing response can delay payment for weeks.',
        ],
      },
      {
        heading: 'Quick steps to take this year',
        paragraphs: [
          'Ask both plans to confirm the primary plan for each family member. Update your records after any change in job, marriage, divorce, or birth. Keep the EOBs from both plans with the provider bills. If you are unsure, contact your state insurance department or the plan\u2019s member services for a clear explanation.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does COB apply to Medicare and an employer plan?',
        a: 'Yes, but the rules are specific. Medicare has its own coordination rules for employer coverage, and the answer depends on the size of the employer and the type of plan. Ask the plan and the Medicare program for guidance.',
      },
      {
        q: 'Can two plans pay more than the cost of care?',
        a: 'No. COB rules are designed to prevent overpayment. The total paid by both plans is limited by the allowed amount for the service.',
      },
      {
        q: 'What if I forgot to tell one plan about the other?',
        a: 'Tell both plans as soon as possible. The plan may recalculate past claims, which can create a refund request. Ask how the correction will be handled.',
      },
      {
        q: 'Does COB affect my premium?',
        a: 'Usually not directly. It affects how claims are paid and how much you owe at the time of care. Ask your plan whether a second plan changes your premium or deductible.',
      },
    ],
  },
  {
    id: 'health-fsa-use-it-or-lose-it',
    title: 'Flexible spending accounts: the year-end deadline that wastes money',
    summary: 'A flexible spending account can save you tax on medical costs, but unused money may expire. Learn the rules, the deadlines, and how to avoid losing funds.',
    category: 'health',
    minutes: 8,
    updated: '2025-06-23',
    sections: [
      {
        heading: 'How an FSA works',
        paragraphs: [
          'A health flexible spending account, usually called an FSA, lets you set aside part of your pay before taxes to cover eligible medical costs. Common uses include copayments, deductibles, prescriptions, dental care, vision care, and certain medical devices. Because the money is taken from your pay before tax, the account can reduce your taxable income. The amount you choose for the year is usually set during open enrollment.',
          'FSAs are offered through employers, and the rules are set by the plan and by federal tax law. Your employer may add funds, but it is not required to. Check your plan\u2019s summary to see what it covers.',
        ],
      },
      {
        heading: 'The use-it-or-lose-it rule',
        paragraphs: [
          'Most FSAs follow a use-it-or-lose-it rule. Money you do not spend by the end of the plan year may be forfeited. Some plans offer a grace period of a few extra months, or allow a limited carryover to the next year. Only the employer decides which option applies, and the amounts may change from year to year, so read your plan document every enrollment season.',
          'The rule is strict because the account is designed for current medical costs, not for long-term savings. That is why careful planning matters. Estimate your expected costs, then leave a margin for surprises.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Suppose you choose a $2,400 annual FSA contribution, which is $200 per month. By October, you have spent $1,300 on eyeglasses, prescriptions, and a dental cleaning. You have $1,100 left, and the plan year ends December 31, with no grace period. If you do not schedule eligible care or buy eligible items, that $1,100 may be lost.',
          'With a few weeks left, you could book a dental check-up, order a backup pair of glasses, buy sunscreen or a first-aid kit if your plan allows it, or refill a prescription early when the rules permit. Check your plan for the exact list of eligible items, because the list is not the same as the list of tax-deductible expenses.',
        ],
      },
      {
        heading: 'How to choose the right amount',
        paragraphs: [
          'Start with your known costs for the year, such as planned procedures, regular prescriptions, and copayments. Add a conservative estimate for routine care. Do not add a large amount for uncertain costs, because you cannot easily undo the election during the year unless you have a qualifying life event. A smaller election that you use fully is usually better than a larger one that expires.',
          'Keep a simple list of expenses and receipts. Many plans offer a debit card, but you may still need to submit documentation. Keep records for at least the period your plan requires, and file any claims before the claim deadline.',
        ],
      },
      {
        heading: 'Watch the claim deadline',
        paragraphs: [
          'Many FSAs have a separate claim filing deadline after the plan year ends. That deadline can be a few months later, and it is different from the spending deadline. Missing it can cost you the money even if you spent it correctly. Calendar both dates, and submit claims as you go rather than all at once.',
          'If you change jobs, check whether your FSA can be transferred, paid out, or closed. Some plans end coverage on the last day of employment, and claims for expenses after that date may not be accepted.',
        ],
      },
      {
        heading: 'Year-end checklist',
        paragraphs: [
          'In the fall, check your balance and the list of eligible items. Schedule any needed care before the deadline. Submit receipts for all eligible spending. Ask your plan administrator about the claim deadline and any grace period. Note your choice for next year during open enrollment, based on what you actually spent.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I use an FSA for over-the-counter medicine?',
        a: 'Many plans allow certain over-the-counter medicines with a prescription or a letter of medical necessity, depending on the rules. Check your plan\u2019s list before you buy.',
      },
      {
        q: 'Can I change my FSA amount during the year?',
        a: 'Generally only after a qualifying life event, such as marriage, birth, or a change in job. Ask your employer for the list of events that allow a change.',
      },
      {
        q: 'Is an FSA the same as an HSA?',
        a: 'No. An HSA is tied to a high-deductible health plan and the money can roll over each year. An FSA is usually tied to the employer and generally follows the use-it-or-lose-it rule.',
      },
      {
        q: 'What happens to my FSA if I leave my job?',
        a: 'Coverage often ends on your last day, but you may still be able to submit claims for expenses incurred before that date. Ask the plan administrator for the deadline and any continuation rules.',
      },
    ],
  },
];
