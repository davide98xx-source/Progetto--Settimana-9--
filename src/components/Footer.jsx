import './Footer.css'

const ROWS = [
  ['Audio and Subtitles', 'Audio Description', 'Help Center', 'Gift Cards'],
  ['Media Center', 'Investor Relations', 'Jobs', 'Terms of Use'],
  ['Privacy', 'Legal Notices', 'Cookie Preferences', 'Corporate Information'],
]

function Footer() {
  return (
    <footer className="nf-footer">
      <div className="nf-footer__grid">
        {ROWS.flat().map((text) => (
          <p key={text} className="nf-footer__link">
            {text}
          </p>
        ))}
        <p className="nf-footer__link">Contact us</p>
        <button className="nf-footer__code">Service Code</button>
      </div>
    </footer>
  )
}

export default Footer