import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT } from '../data/site.js'

const LAST_UPDATED = 'December 2026'

const SECTIONS = [
  {
    id: 'introduction',
    title: 'Introduction',
    body: (
      <>
        <p>
          Smart Money Solution (&ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) is a loan
          distribution service that helps individuals and businesses find suitable loan products
          from banks and Non-Banking Financial Companies (NBFCs). We are not a bank or an NBFC, and
          we do not lend money ourselves.
        </p>
        <p>
          This Privacy Policy explains what information we collect when you use our website or
          contact us, how we use and store it, when we share it, and the choices available to you.
          By using our website or submitting an enquiry, you acknowledge that you have read this
          policy.
        </p>
      </>
    ),
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    body: (
      <>
        <p>We collect information in the following ways:</p>
        <ul>
          <li>
            <strong>Information you provide:</strong> details you enter in our callback or enquiry
            forms, or share with us by phone, email, WhatsApp or in person.
          </li>
          <li>
            <strong>Information collected during loan processing:</strong> documents and details
            needed to assess your eligibility and submit your application to lenders.
          </li>
          <li>
            <strong>Technical information:</strong> basic data sent automatically by your browser,
            such as device type, browser type, pages visited and approximate time of visit.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'personal-information',
    title: 'Personal Information',
    body: (
      <>
        <p>Depending on how you interact with us, personal information may include:</p>
        <ul>
          <li>Full name, mobile number and email address</li>
          <li>Residential and business address</li>
          <li>Date of birth and identity details such as PAN or Aadhaar, when required for KYC</li>
          <li>Employment or business details</li>
          <li>The loan type and amount you are interested in</li>
        </ul>
        <p>
          We only ask for information that is reasonably needed to respond to your enquiry or to
          process your loan application.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How We Use Your Information',
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>Respond to your enquiry and call you back about loan options</li>
          <li>Assess your eligibility and identify suitable lenders and products</li>
          <li>Prepare, submit and follow up on your loan application with lenders</li>
          <li>Keep you informed about the status of your application</li>
          <li>Maintain records as required for our business and under applicable law</li>
          <li>Improve our website and services</li>
        </ul>
        <p>
          We will not use your information for purposes unrelated to the above without informing
          you and, where required, obtaining your consent.
        </p>
      </>
    ),
  },
  {
    id: 'loan-financial-information',
    title: 'Loan Application and Financial Information',
    body: (
      <>
        <p>
          To process a loan enquiry, we may need financial information and documents such as income
          proof, salary slips, income tax returns, bank statements, business financials, GST
          records, property documents and details of existing loans.
        </p>
        <p>
          This information is collected only for the purpose of evaluating and processing your loan
          requirement. Lenders may also carry out their own checks, including credit bureau
          enquiries, under their own policies and with your consent where required.
        </p>
      </>
    ),
  },
  {
    id: 'sharing-with-lenders',
    title: 'Sharing of Information with Banks and NBFCs',
    body: (
      <>
        <p>
          Because our service is to connect you with lenders, we may share your personal, financial
          and loan-related information with relevant banks and NBFCs when this is needed to process
          your loan enquiry or application. Such sharing is subject to your consent and to
          applicable law.
        </p>
        <p>We may also share information:</p>
        <ul>
          <li>With service providers who help us operate our business, only to the extent needed</li>
          <li>When required by law, regulation, court order or a government authority</li>
          <li>To protect our rights or to prevent fraud or misuse of our services</li>
        </ul>
        <p>
          We do not sell your personal information. Once your information is shared with a lender,
          its handling is also governed by that lender&rsquo;s own privacy policy.
        </p>
      </>
    ),
  },
  {
    id: 'data-security',
    title: 'Data Security',
    body: (
      <p>
        We take reasonable administrative and technical measures to protect your information from
        unauthorised access, loss, misuse or alteration, and we limit access to people who need it
        to serve you. However, no method of transmission over the internet or electronic storage is
        completely secure, and we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and Website Usage',
    body: (
      <>
        <p>
          Our website may use cookies and similar technologies to keep the site working properly
          and to understand how visitors use it, for example which pages are visited most often.
        </p>
        <p>
          You can block or delete cookies through your browser settings. Some parts of the website
          may not work as intended if cookies are disabled.
        </p>
      </>
    ),
  },
  {
    id: 'data-retention',
    title: 'Data Retention',
    body: (
      <p>
        We keep your information only for as long as needed for the purposes described in this
        policy, including to process your enquiry, to maintain business records, and to meet legal,
        regulatory or accounting requirements. When it is no longer needed, we delete it or make it
        anonymous in a reasonable manner.
      </p>
    ),
  },
  {
    id: 'user-rights',
    title: 'User Rights',
    body: (
      <>
        <p>Subject to applicable law, you may:</p>
        <ul>
          <li>Ask for access to the personal information we hold about you</li>
          <li>Ask us to correct information that is inaccurate or incomplete</li>
          <li>Ask us to delete your information where we are not required to keep it</li>
          <li>Withdraw your consent to further processing or to being contacted</li>
        </ul>
        <p>
          To make a request, contact us using the details below. Withdrawing consent may mean we are
          unable to continue processing a loan enquiry, and it does not affect processing already
          carried out.
        </p>
      </>
    ),
  },
  {
    id: 'third-party-links',
    title: 'Third-Party Links',
    body: (
      <p>
        Our website may contain links to third-party websites, including those of banks and NBFCs.
        We are not responsible for the content or privacy practices of those websites. We encourage
        you to read their privacy policies before sharing any information with them.
      </p>
    ),
  },
  {
    id: 'childrens-privacy',
    title: "Children's Privacy",
    body: (
      <p>
        Our services are intended for adults. We do not knowingly collect personal information from
        anyone under 18 years of age, except where a minor is involved in an application through a
        parent or guardian (for example, as the student in an education loan). If you believe a
        minor has shared information with us without such involvement, please contact us and we
        will take appropriate steps to delete it.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to This Privacy Policy',
    body: (
      <p>
        We may update this Privacy Policy from time to time. Any changes will be posted on this page
        with a revised &ldquo;Last updated&rdquo; date. We encourage you to review this page
        periodically.
      </p>
    ),
  },
  {
    id: 'contact-information',
    title: 'Contact Information',
    body: (
      <>
        <p>
          If you have questions about this Privacy Policy or want to make a request about your
          information, please contact us:
        </p>
        <div className="contact-box">
          <p>
            <strong>Smart Money Solution</strong>
          </p>
          <p>
            Phone: <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
          </p>
          <p>
            Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
          <p>Hours: {CONTACT.hours}</p>
        </div>
      </>
    ),
  },
]

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = 'Privacy Policy | Smart Money Solution'
  }, [])

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / Privacy Policy
          </div>
          <h1>Privacy Policy</h1>
          <p>
            How Smart Money Solution collects, uses, stores and protects the information you share
            with us when you enquire about or apply for a loan.
          </p>
          <span className="updated">Last updated: {LAST_UPDATED}</span>
        </div>
      </div>

      <section className="alt">
        <div className="wrap policy-layout">
          <aside className="toc" aria-label="Contents">
            <h4>Contents</h4>
            <ol>
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <Link to={{ hash: s.id }}>{s.title}</Link>
                </li>
              ))}
            </ol>
          </aside>

          <article className="policy">
            {SECTIONS.map((s, i) => (
              <section id={s.id} key={s.id}>
                <h2>
                  <span className="num">{i + 1}.</span>
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}

            <div className="policy-actions">
              <Link className="btn" to="/">
                Back to Home
              </Link>
              <Link className="btn outline" to="/#contact">
                Contact Us
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
