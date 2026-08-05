import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <span>© {new Date().getFullYear()} Devashish Bhadoria</span>
        <span className="site-footer__note">Built with React, deployed on Vercel</span>
      </div>
    </footer>
  )
}
