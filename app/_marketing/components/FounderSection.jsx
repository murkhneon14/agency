import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  MSME_NUMBER,
  SEND_MESSAGE_LINK,
  START_PROJECT_LINK,
} from "../contact.js";

const FOUNDERS = [
  { name: "Nikhil", title: "Co-founder" },
  { name: "Parasar", title: "Co-founder" },
];

export function FounderSection() {
  return (
    <div className="founder-footer-section">
      {" "}
      <div className="founder-footer-content">
        {" "}
        <div className="footer-lines-group">
          {" "}
          <p className="footer-story-text">
            {"You don’t need ten tools."}
          </p>
          {" "}
          <p className="footer-story-text">
            {"You don’t need to overthink this."}
          </p>
          {" "}
          <p className="footer-story-text" style={{"marginTop":"14px"}}>
            {"You just need "}
            <span className="highlighter-green">
              {"8bitbrains"}
            </span>
          </p>
          {" "}
        </div>
        {" "}
        {" "}
        <div className="footer-founders-row">
          {FOUNDERS.map((founder) => (
            <div className="footer-founder-block" key={founder.name}>
              <div className="founder-signature-wrap">
                <span className="founder-signature-text" aria-hidden="true">{founder.name}</span>
              </div>
              <div className="founder-name-label">{founder.name}</div>
              <div className="founder-title-label">{founder.title}</div>
            </div>
          ))}
        </div>
        {" "}
        <div className="footer-actions-row">
          {" "}
          <a href={START_PROJECT_LINK} target="_blank" rel="noreferrer" className="footer-pill-btn">
            {" "}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{"flexShrink":"0"}}>
              <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
              <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
              <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
              <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
            </svg>
            {" "}
            <span>
              {"Start Project"}
            </span>
            {" "}
          </a>
          {" "}
          <a href="#pricing" className="footer-pill-btn">
            {" "}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{"flexShrink":"0"}}>
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
            </svg>
            {" "}
            <span>
              {"See Pricing"}
            </span>
            {" "}
          </a>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      {" "}
      <div className="footer-grassy-container">
        {" "}
        <div className="footer-grassy-fade-top"></div>
        {" "}
        <img src="/grass-hill.png" alt="Lush grass hill" className="footer-grassy-img" />
        {" "}
      </div>
      {" "}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer-section">
      {" "}
      <p>
        {"© 2026 8bitbrains | All rights reserved"}
      </p>
      <p className="footer-contact-line">
        <a href={CONTACT_PHONE_TEL} style={{"color":"#456176","textDecoration":"none"}}>{CONTACT_PHONE_DISPLAY}</a>
        {" · "}
        <a href={SEND_MESSAGE_LINK} target="_blank" rel="noreferrer" style={{"color":"#456176","textDecoration":"none"}}>{"WhatsApp"}</a>
        {MSME_NUMBER ? ` · MSME (Udyam) registered: ${MSME_NUMBER}` : null}
      </p>
      {" "}
      <div style={{"display":"flex","gap":"16px","justifyContent":"center","marginTop":"12px"}}>
        {" "}
        <a href="https://www.instagram.com/8bitbrains" style={{"color":"#456176","textDecoration":"none"}}>
          {"Instagram"}
        </a>
        {" "}
        <a href="https://www.youtube.com/@8bitbrainsX" style={{"color":"#456176","textDecoration":"none"}}>
          {"YouTube"}
        </a>
        {" "}
      </div>
      {" "}
    </footer>
  );
}
