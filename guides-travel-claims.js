// Travel and claims guides. Each guide: { id, title, summary, category, minutes, updated, sections, faq }

export const TRAVEL_CLAIMS_GUIDES = [
  {
    id: 'claims-appraisal-clause',
    title: 'The appraisal clause: how to settle a property claim dispute without a lawsuit',
    summary: 'When you and your insurer disagree on the value of a property loss, an appraisal clause can settle the amount. Learn how the process works and when to use it.',
    category: 'claims',
    minutes: 9,
    updated: '2025-06-05',
    sections: [
      {
        heading: 'When a disagreement is about the amount',
        paragraphs: [
          'Most property claim disputes are not about whether the policy covers the loss. They are about how much the loss is worth. The insurer may estimate that a roof needs $6,000 of repairs, while your contractor says $11,000. Both sides may agree that hail damaged the roof, but they cannot agree on the scope and the price. That is the situation an appraisal clause is designed for.',
          'An appraisal clause is written into many homeowners and property policies. It gives each side the right to hire an independent appraiser, and if they cannot agree, an umpire decides the disputed items. It is a way to settle the value without going to court, though it does not decide whether the claim is covered.',
        ],
      },
      {
        heading: 'How the process works',
        paragraphs: [
          'Either side can usually start appraisal by sending a written demand. Each party then selects a competent appraiser, who must be independent and often licensed in the relevant field. The two appraisers try to agree on the amount of loss, item by item. If they agree, the result is binding on the amount. If they disagree, they select a neutral umpire. The umpire reviews the disputed items, and an agreement between the umpire and one appraiser sets the final amount.',
          'The clause usually limits appraisal to the value of the loss. It does not usually decide questions such as whether a cause of loss is covered, whether the policy applies, or whether the insured complied with duties after the loss. Those questions may still need a separate process.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Suppose a kitchen fire causes damage. The insurer\u2019s estimate is $42,000. The homeowner\u2019s contractor estimates $58,000, mostly for cabinet replacement and code upgrades. The two appraisers meet, agree on $12,000 of items, but disagree on $16,000 of cabinets and $8,000 of electrical work. The umpire reviews those items and sets an amount of $10,000 for cabinets and $6,000 for electrical. The final award is the agreed $12,000, plus the umpire amounts, totaling $28,000, which is then combined with the rest of the estimate and reduced by the deductible.',
          'The example shows that the outcome may land between the two estimates, not at either extreme. Each party pays its own appraiser, and the umpire fee is often split. The cost is usually less than a court case, but it is not free.',
        ],
      },
      {
        heading: 'Preparing for appraisal',
        paragraphs: [
          'Gather the estimates, photos, receipts, and any reports from experts. Ask your contractor to itemize the work and explain the price of each line. Keep a written record of each communication with the insurer. Choose an appraiser with experience in your type of loss, and make sure they have no conflict of interest with the insurer or the contractor.',
          'Ask your appraiser to explain the methods used, such as local labor rates, material prices, and building code requirements. A clear, itemized report is far more persuasive than a single total.',
        ],
      },
      {
        heading: 'Mistakes that weaken your position',
        paragraphs: [
          'The first mistake is missing a deadline. Some policies require a written demand within a set period after the dispute arises. The second mistake is assuming the appraiser can decide coverage. In many states, appraisers cannot decide whether the loss is covered, and that issue may need a court or a separate review.',
          'The third mistake is accepting a partial payment without a written reservation of rights. If the insurer pays an undisputed amount, ask that the payment be credited toward the final award, and keep your right to appraisal open.',
        ],
      },
      {
        heading: 'When to get a lawyer',
        paragraphs: [
          'Consider a lawyer if the insurer denies coverage, if the dispute involves bad faith, or if the amount at stake is large. A lawyer can also help you decide whether appraisal is the right step, and whether the process is governed by specific state rules. Your state insurance department can explain your options and accept a complaint at no cost.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I use appraisal if the insurer says the loss is not covered?',
        a: 'Often no, because appraisal usually decides value rather than coverage. Ask your insurer and a licensed professional whether the issue can be resolved by appraisal in your state.',
      },
      {
        q: 'Who pays the appraiser?',
        a: 'Each party usually pays its own appraiser. The umpire fee is often split between the insurer and the insured, though the policy wording and state law can change that.',
      },
      {
        q: 'Is the appraisal decision final?',
        a: 'The amount of loss is usually binding, but the decision may not resolve coverage or other disputes. Read the policy and the award carefully before you accept.',
      },
      {
        q: 'Does the contractor have to be involved?',
        a: 'Not necessarily, but a contractor\u2019s itemized estimate is helpful evidence. Your appraiser can use it, along with other documents, to support the claimed amount.',
      },
    ],
  },
  {
    id: 'claims-proof-of-loss-deadlines',
    title: 'Proof of loss deadlines: the paperwork rule that quietly ends many claims',
    summary: 'A sworn proof of loss is often required within a fixed number of days after a claim. Learn what it must include, the deadlines that apply, and how to avoid missing them.',
    category: 'claims',
    minutes: 8,
    updated: '2025-06-12',
    sections: [
      {
        heading: 'What a proof of loss is',
        paragraphs: [
          'A proof of loss is a formal, usually sworn statement that describes a loss, its cause, the date, and the amount you are claiming. Insurers ask for it so they can verify what happened and how much is owed. It is often a standard form provided by the insurer, but some insurers accept a letter that contains the same information.',
          'Many property policies require you to submit a proof of loss within a set number of days after the insurer asks for it, often 60 days. The exact timeline varies by policy and state. The request may come in writing after your initial claim, so check every letter from the insurer for a deadline.',
        ],
      },
      {
        heading: 'What the form usually asks for',
        paragraphs: [
          'Expect questions about the date and time of the loss, the cause, the location, and the damaged property. You will usually list each item with its age, original cost, and estimated replacement value. You may need to state whether other insurance covers the loss, and whether you have made other claims for the same event.',
          'The form is signed under oath in many cases, so accuracy matters. If you are not sure of an answer, say so, and explain how you estimated the figure. Estimates are acceptable when the policy allows them, but they should be reasonable and documented.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Imagine a storm damages a fence, a shed, and the contents of a garage. The initial claim is reported on June 3, and the insurer sends a proof of loss request on June 10 with a 60-day deadline. The homeowner waits for the contractor\u2019s bid, which arrives on July 25. The deadline is August 9. The homeowner submits the form on August 2 with the bid, photos, and a list of garage items. The claim is accepted for the fence and shed, while the garage items are reviewed further.',
          'Had the homeowner waited until August 12, the insurer could have denied the claim as late, depending on the policy and state rules. The lesson is to submit the form on time, even if some amounts are estimates, and update the claim later if needed.',
        ],
      },
      {
        heading: 'Why deadlines are sometimes missed',
        paragraphs: [
          'Most missed deadlines come from confusion about which date counts. Some policies count from the date of loss, some count from the insurer\u2019s request, and some count from the date of the final adjuster report. Another reason is that the homeowner expects the insurer to send reminders, which may not happen. A third reason is that the claim is handled by a different person than the one who first took the call.',
          'Keep a claim log with all letters, emails, and call notes. Calendar the earliest possible deadline, not the latest one. If a deadline is unclear, send a written request for clarification and keep the reply.',
        ],
      },
      {
        heading: 'What to do if you are late',
        paragraphs: [
          'Submit the proof of loss as soon as you realize it is late. Explain the reason in writing, and include any documents that show you were trying to comply. Some states require insurers to show prejudice before denying a claim for late proof of loss, which means the insurer must show that the delay harmed its ability to investigate.',
          'Do not assume the late filing will be accepted. Ask for the insurer\u2019s decision in writing, and if it denies the claim, ask for the policy provision and the state rule that applies. Your state insurance department can help you review the decision.',
        ],
      },
      {
        heading: 'A simple process',
        paragraphs: [
          'Read every letter from the insurer as soon as it arrives. Write the deadline on your calendar, and set a reminder one week before. Collect estimates, photos, receipts, and an inventory list. Complete the form carefully, sign it, and keep a copy. Send it in a way that gives you proof of delivery, and save the confirmation.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can the insurer ask for a proof of loss more than once?',
        a: 'Yes, in some cases, especially if the claim changes. Respond to each request by the deadline stated in the letter.',
      },
      {
        q: 'Do I need a notary?',
        a: 'Some forms must be notarized or signed under oath. Check the form instructions. A notary service may charge a small fee.',
      },
      {
        q: 'What if I cannot estimate the value of some items?',
        a: 'Give your best reasonable estimate, explain how you calculated it, and note that the figure may be updated. Many policies allow revised amounts as more information becomes available.',
      },
      {
        q: 'Does proof of loss apply to health or life insurance?',
        a: 'Those policies use claim forms and deadlines too, but the names and rules differ. Check the claim instructions for the specific policy.',
      },
    ],
  },
  {
    id: 'travel-pre-existing-look-back',
    title: 'Pre-existing condition waivers in travel insurance: the look-back rule that decides your claim',
    summary: 'Travel policies often exclude medical costs for conditions you had before the trip. Learn how the look-back period works, what the waiver requires, and how to qualify.',
    category: 'travel',
    minutes: 9,
    updated: '2025-06-19',
    sections: [
      {
        heading: 'What a pre-existing condition exclusion means',
        paragraphs: [
          'Many travel medical policies exclude claims for a condition that you had, or for which you received treatment, shortly before the trip. The rule is designed to prevent people from buying coverage after they already know they will need care. The exclusion usually applies to medical costs related to the condition, not to every injury or illness during the trip.',
          'The most important term is the look-back period. It is the time before your trip start date during which the insurer checks your medical history. Common periods are 60, 90, or 180 days, but the exact rule depends on the policy.',
        ],
      },
      {
        heading: 'How the waiver can remove the exclusion',
        paragraphs: [
          'Some policies offer a pre-existing condition waiver. If you buy the policy within a short window after your first trip payment, and you meet the stated health conditions, the exclusion may be waived. That usually means you were in stable health when you bought the coverage and you did not travel against medical advice. The exact conditions are written in the policy and can differ widely.',
          'Read the waiver conditions carefully. Some require that you purchase the plan within a set number of days after your initial trip deposit. Others require that you be medically fit to travel on the purchase date. Missing one condition can remove the waiver.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Suppose a traveler books a $3,000 trip on March 1 and pays the deposit. The traveler buys a policy on March 10 that includes a pre-existing waiver for purchases within 14 days of the first deposit. The traveler had a heart medication change in January, which is within the 90-day look-back. Because the policy was bought within the waiver window and the traveler was stable on the purchase date, the pre-existing exclusion may be waived. If the traveler is hospitalized for that condition in Italy, the medical bill of $18,000 could be covered, subject to the policy limits and deductible.',
          'If the same traveler had bought the policy on April 15, the waiver would not apply. The exclusion would then likely deny the claim for that condition, even though the trip was the same.',
        ],
      },
      {
        heading: 'What to disclose and what to keep',
        paragraphs: [
          'Answer the health questions completely. Disclose every doctor visit, test, medication, and diagnosis in the look-back period. Keep the medical records, prescription list, and doctor\u2019s note stating that you are fit to travel. These documents can be important if the insurer later reviews the claim.',
          'Keep the trip booking, the deposit receipts, and the date you bought the policy. If you buy additional coverage later, keep the new policy and compare its waiver terms with the original.',
        ],
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The most common mistake is assuming that a policy with a "medical" label covers everything. Another is buying coverage after a health change without checking the look-back rule. A third is treating a doctor\u2019s advice to avoid travel as a minor detail, because a trip taken against that advice may create a claim problem.',
          'Some travelers also forget that a pre-existing exclusion can apply to emergency evacuation, trip cancellation, and interruption benefits, not only to medical bills. Read each benefit separately.',
        ],
      },
      {
        heading: 'Before you buy',
        paragraphs: [
          'Ask the insurer to explain the look-back period and the waiver in plain words. Compare two or three policies if your health history is complicated. Make sure your doctor agrees that you are fit to travel, and write down the date. Buying early is usually the simplest way to keep the best terms.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does travel insurance cover a condition that was stable for years?',
        a: 'It depends on the look-back period and the policy. A condition that was stable and without treatment during the look-back may not trigger the exclusion, but the insurer decides based on its own rules.',
      },
      {
        q: 'Do I need travel insurance if my health plan covers me abroad?',
        a: 'Many domestic health plans cover little or nothing outside the country. Check your plan\u2019s international terms, and consider evacuation coverage if you travel to remote areas.',
      },
      {
        q: 'Can I buy a policy after my trip starts?',
        a: 'Some insurers allow it, but the waiver and some benefits may not be available. Buy coverage as early as possible for the best terms.',
      },
      {
        q: 'What if my doctor says I should not travel?',
        a: 'Follow the medical advice. A trip taken against that advice can create a claim problem, and the safest choice is to postpone or cancel with the right coverage.',
      },
    ],
  },
  {
    id: 'travel-delay-vs-cancellation',
    title: 'Trip delay vs trip cancellation: the hours and dates that decide your payout',
    summary: 'Trip delay and trip cancellation coverage pay for different problems. Learn the time thresholds, the covered reasons, and the proof you need for each claim.',
    category: 'travel',
    minutes: 8,
    updated: '2025-06-26',
    sections: [
      {
        heading: 'Two different risks',
        paragraphs: [
          'Trip cancellation coverage pays when you must cancel a trip before it starts, usually for a covered reason such as illness, a death in the family, or a severe weather event at your home. Trip delay coverage pays when your trip is delayed after it starts, for example when a flight is held for many hours. The two benefits are often sold together, but they have different triggers, limits, and documentation rules.',
          'Read the policy definitions for "covered reason" and "delay". The definition of delay often sets a minimum time, such as six hours, before benefits apply. Cancellation rules often require that the cause occurred after you bought the policy.',
        ],
      },
      {
        heading: 'The time thresholds',
        paragraphs: [
          'A trip delay benefit may begin after a set number of hours, and it may pay a daily amount for meals and lodging up to a maximum. A common structure might be a benefit after six hours, with a daily limit of $150 for up to three days. The clock often starts from the scheduled departure time, not the time you arrived at the airport.',
          'Cancellation benefits are usually paid for the non-refundable portion of the trip cost, up to the policy limit, if the cancellation is for a covered reason. Some policies also require a doctor\u2019s note or a death certificate. The date you cancelled and the date of the covered event are both important.',
        ],
      },
      {
        heading: 'A worked example with numbers',
        paragraphs: [
          'Imagine a family whose flight is delayed for eight hours because of a mechanical problem. The policy pays $150 per day for meals and lodging after six hours, up to three days. The family spends $420 on a hotel and meals for one night. The policy may pay up to $150 for that day, leaving $270 unpaid, depending on how the daily benefit is defined.',
          'Now consider cancellation. The same family cancels a $4,000 trip two weeks before departure because a parent is hospitalized. The non-refundable deposit is $2,600, and the cancellation policy pays that amount, minus the deductible, if the hospitalization is a covered reason and the policy was bought before the event.',
        ],
      },
      {
        heading: 'Keep the right proof',
        paragraphs: [
          'For a delay, keep the airline or carrier letter that shows the delay time and the reason. Save receipts for meals, lodging, and transportation. Photograph the departure board if the carrier does not provide a letter. For a cancellation, keep the doctor\u2019s note, the hospital record if available, the booking confirmation, and the refund statement from the supplier.',
          'Submit claims as soon as possible. Many policies have a deadline, often 60 to 90 days after the event. Missing that deadline can end the claim even if the event was covered.',
        ],
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The first mistake is cancelling for a reason that is not covered, such as a change of mind or work schedule. The second is failing to read the cancellation timeline. Some policies only cover cancellations made before a certain date. The third is assuming that a delay will be paid automatically. Most delays require a claim with proof.',
        ],
      },
      {
        heading: 'Before you travel',
        paragraphs: [
          'Ask whether the policy covers both delay and cancellation, and what the thresholds are. Confirm the covered reasons in writing. Save the policy documents on your phone and in your email. Know who to call first, and keep the claim number with you while travelling.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does a weather delay count for cancellation?',
        a: 'Sometimes, if the weather affects the destination or your home and the policy lists it as a covered reason. Check the exact wording and any waiting periods.',
      },
      {
        q: 'Is the airline\u2019s compensation the same as travel insurance?',
        a: 'No. Airlines follow their own rules and may offer meal vouchers or rebooking, but insurance pays under the policy terms. Check both sources before you spend money.',
      },
      {
        q: 'Can I claim both delay and cancellation for the same trip?',
        a: 'Usually not for the same loss. A trip that is cancelled cannot be delayed. Read the policy to see how overlapping benefits are handled.',
      },
      {
        q: 'Do I need to buy the policy at the time of booking?',
        a: 'For cancellation, buying soon after the first trip payment is often required for the best coverage. Some policies limit benefits for purchases made later.',
      },
    ],
  },
];
