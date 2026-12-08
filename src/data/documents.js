// Document checklist per loan product. Each group = { heading, items[] }.
export const DOCUMENTS = [
  {
    product: 'Home Loan',
    groups: [
      { heading: 'Identity & Address', items: ['Aadhaar card, PAN card', 'Passport-size photographs'] },
      {
        heading: 'Income Proof',
        items: [
          'Salaried: last 3 months salary slips, Form 16, last 2 years ITR',
          'Self-employed: last 2 to 3 years ITR with computation, audited financials',
        ],
      },
      { heading: 'Banking', items: ['Last 6 months bank statements (all accounts)'] },
      {
        heading: 'Property',
        items: [
          'Sale agreement or allotment letter, title deed, approved plan',
          'Encumbrance certificate, property tax receipts, NOC from society or builder',
        ],
      },
    ],
  },
  {
    product: 'Loan Against Property',
    groups: [
      { heading: 'Identity & Address', items: ['Aadhaar card, PAN card, address proof'] },
      {
        heading: 'Income Proof',
        items: ['Salary slips and Form 16, or ITR with computation for self-employed'],
      },
      { heading: 'Banking', items: ['Last 6 to 12 months bank statements'] },
      {
        heading: 'Property',
        items: [
          'Original title deed and chain of previous title documents',
          'Encumbrance certificate, property tax receipts, approved plan, occupancy certificate',
          'Existing loan statement, if any',
        ],
      },
    ],
  },
  {
    product: 'SME & Working Capital',
    groups: [
      {
        heading: 'Business Registration',
        items: [
          'GST registration and returns (last 12 months), Udyam certificate',
          'Incorporation documents: MOA and AOA, partnership deed, or GST registration for proprietorship',
          'Shop and establishment or trade license',
        ],
      },
      {
        heading: 'Financials',
        items: [
          'ITR and audited financials for last 2 to 3 years',
          'Current year provisional financials and stock and debtor statements',
        ],
      },
      {
        heading: 'Banking & Promoters',
        items: [
          'Current account statements for last 12 months',
          'KYC and address proof of all promoters and directors, with PAN',
          'Statement of existing loans and credit facilities',
        ],
      },
    ],
  },
  {
    product: 'Education Loan',
    groups: [
      {
        heading: 'Student',
        items: [
          'Aadhaar card, PAN card, passport (mandatory for study abroad)',
          'Academic mark sheets and certificates from 10th onwards',
          'Entrance exam scorecard (e.g. GRE, GMAT, IELTS, TOEFL, JEE, CAT, if applicable)',
        ],
      },
      {
        heading: 'Admission',
        items: [
          'Admission or offer letter from the institution',
          'Fee structure and cost estimate, including hostel and living expenses',
          'Visa documents and I-20 or CAS, for study abroad',
        ],
      },
      {
        heading: 'Co-applicant / Guarantor',
        items: [
          'KYC, income proof (salary slips, ITR), and last 6 months bank statements',
          'Property papers, if collateral is offered',
        ],
      },
    ],
  },
  {
    product: 'Auto Loan',
    groups: [
      {
        heading: 'Identity & Income',
        items: [
          'Aadhaar card, PAN card, driving license',
          'Salary slips (3 months) and Form 16, or ITR for self-employed',
        ],
      },
      { heading: 'Banking', items: ['Last 6 months bank statements'] },
      {
        heading: 'Vehicle',
        items: [
          'Proforma invoice or quotation from the dealer',
          'For used cars: RC copy, valuation report, and insurance papers',
        ],
      },
    ],
  },
  {
    product: 'Builder Project Funding',
    groups: [
      {
        heading: 'Company Documents',
        items: [
          'Certificate of incorporation, MOA and AOA, GST registration',
          'Board resolution authorising the loan',
          'KYC and address proof of directors and promoters',
        ],
      },
      {
        heading: 'Financials',
        items: [
          'ITR and audited financials for last 2 to 3 years',
          'Bank statements (last 12 months) and statements of existing project loans',
        ],
      },
      {
        heading: 'Project',
        items: [
          'RERA registration, approved building plans, and environmental clearances',
          'Land title documents, sanctioned plan, and encumbrance certificate',
          'Project cost estimate and sales status, certified by a chartered accountant',
          'Construction schedule and buyer agreements',
        ],
      },
    ],
  },
  {
    product: 'Personal Loan',
    groups: [
      { heading: 'Identity & Address', items: ['Aadhaar card, PAN card, address proof'] },
      {
        heading: 'Income Proof',
        items: [
          'Last 3 months salary slips and Form 16 (salaried)',
          'Last 2 years ITR with computation (self-employed)',
        ],
      },
      { heading: 'Banking', items: ['Last 3 to 6 months bank statements showing salary credit'] },
      { heading: 'Employment', items: ['Employee ID card or appointment letter, company details'] },
    ],
  },
  {
    product: 'Equipment Financing',
    groups: [
      {
        heading: 'Business & Identity',
        items: [
          'GST registration, Udyam certificate, business incorporation documents',
          'Aadhaar and PAN of proprietor, partners, or directors',
        ],
      },
      {
        heading: 'Financials',
        items: ['ITR and financials for last 2 years', 'Bank statements for last 6 to 12 months'],
      },
      {
        heading: 'Equipment',
        items: [
          'Vendor quotation and proforma invoice for the equipment',
          'Equipment specifications and delivery schedule',
        ],
      },
    ],
  },
  {
    product: 'Machinery Loan',
    groups: [
      {
        heading: 'Business & Identity',
        items: [
          'GST registration, Udyam certificate, factory or shop establishment license',
          'Incorporation documents and KYC of promoters',
        ],
      },
      {
        heading: 'Financials',
        items: [
          'ITR and audited financials for last 2 to 3 years',
          'Bank statements for last 12 months and statements of existing loans',
          'Project report or DPR for new units',
        ],
      },
      {
        heading: 'Machinery & Premises',
        items: [
          'Machinery quotation or proforma invoice from supplier',
          'Factory premises ownership or lease agreement, electricity bill',
          'Pollution control consent, if applicable',
        ],
      },
    ],
  },
  {
    product: 'Business Loan',
    groups: [
      {
        heading: 'Business & Identity',
        items: [
          'GST registration and returns, business registration documents',
          'KYC and address proof of owners and directors',
        ],
      },
      {
        heading: 'Financials',
        items: ['ITR and financials for last 2 to 3 years', 'Bank statements for last 12 months'],
      },
      {
        heading: 'Purpose',
        items: [
          'Project report, expansion plan, or purchase quotation for the funded purpose',
          'Statement of existing loans, if any',
        ],
      },
    ],
  },
]
