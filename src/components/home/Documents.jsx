import { DOCUMENTS } from '../../data/documents.js'

export default function Documents() {
  return (
    <section id="documents" className="alt">
      <div className="wrap">
        <h2>Documents Required</h2>
        <p className="sub">
          Tap a loan product to see the typical document checklist. Requirements vary by lender and
          profile, and our team will confirm the exact list for your case.
        </p>

        {DOCUMENTS.map((doc) => (
          <details className="doc" key={doc.product}>
            <summary>{doc.product}</summary>
            <div className="body">
              {doc.groups.map((g) => (
                <div key={g.heading}>
                  <h4>{g.heading}</h4>
                  <ul>
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
