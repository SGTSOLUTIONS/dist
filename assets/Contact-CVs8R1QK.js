import{D as e,O as t,b as n}from"./index-CVjoDcyy.js";import{n as r,t as i}from"./4-B86hCahA.js";import{n as a,r as o,t as s}from"./4-DyFhAj78.js";import{t as c}from"./services-bg-CzzPhrDT.js";var l=t(e(),1),u=n(),d=()=>{let[e,t]=(0,l.useState)({name:``,email:``,phone:``,service:``,message:``}),[n,d]=(0,l.useState)(``),[f,p]=(0,l.useState)(!1),m=n=>{t({...e,[n.target.id]:n.target.value})};return(0,l.useEffect)(()=>{window.scrollTo(0,0)},[]),(0,u.jsxs)(`div`,{className:`contact-page`,children:[(0,u.jsx)(`style`,{children:`
        /* ===== GLOBAL RESET & BASE ===== */
        .contact-page * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .contact-page {
          font-family: 'Poppins', 'Roboto', sans-serif;
          background: #ffffff;
          color: #1a1a2e;
          line-height: 1.7;
          overflow-x: hidden;
        }

        .contact-page a {
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .contact-page img {
          max-width: 100%;
          height: auto;
          display: block;
        }

        /* ✅ FIXED - Scope container to contact-page only */
        .contact-page .container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        /* ===== TYPOGRAPHY ===== */
        .subTitle {
          font-size: 17px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #bb0b0b;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .secTitle {
          font-size: 38px;
          font-weight: 700;
          line-height: 1.2;
          color: #0a1922;
          margin-bottom: 12px;
        }

        .secTitle span {
          color: #bb0b0b;
        }

        /* ===== BUTTONS ===== */
        .berpo_btn {
          display: inline-block;
          background: #bb0b0b;
          color: #ffffff;
          font-weight: 600;
          padding: 1px 38px;
          border-radius: 50px;
          font-size: 15px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: center;
        }

        .berpo_btn:hover {
          background: #9e0909;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(187, 11, 11, 0.25);
          color: #fff;
        }

        .berpo_btn-outline {
          display: inline-block;
          background: transparent;
          color: #bb0b0b;
          font-weight: 600;
          padding: 12px 36px;
          border-radius: 50px;
          font-size: 15px;
          border: 2px solid #bb0b0b;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: center;
        }

        .berpo_btn-outline:hover {
          background: #bb0b0b;
          color: #ffffff;
          transform: translateY(-2px);
        }

        /* ===== HERO SECTION ===== */
        .hero-section {
          position: relative;
          padding: 120px 0 80px;
          background: linear-gradient(135deg, #f1f1f1 0%, #1a2a3a 100%);
          overflow: hidden;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url(${c}) center/cover;
          opacity: 1;
          z-index: 0;
        }

        .hero-section .container {
          position: relative;
          z-index: 1;
        }

        .hero-icon {
          font-size: 64px;
          color: #bb0b0b;
          margin-bottom: 20px;
        }

        .hero-title {
          font-size: 48px;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.2;
          margin-bottom: 16px;
        }

        .hero-title span {
          color: #bb0b0b;
        }

        .hero-description {
          font-size: 18px;
          color: #b0b0c8;
          max-width: 700px;
          margin: 0 auto 30px;
          line-height: 1.8;
        }

        /* ===== SECTION SPACING ===== */
        .section-padding {
          padding: 70px 0;
        }

        .section-padding-sm {
          padding: 50px 0;
        }

        .bg-light {
          background: #f8f9fc;
        }

        .bg-dark {
          background: #0D364F !important;
          color: #fff;
        }

        .text-center {
          text-align: center;
        }

        .text-white {
          color: #ffffff;
        }

        .text-white .secTitle {
          color: #ffffff;
        }

        .mt-5 {
          margin-top: 40px;
        }

        .mb-4 {
          margin-bottom: 30px;
        }

        /* ===== CONTACT GRID ===== */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-top: 40px;
        }

        .contact-info-card {
          background: #ffffff;
          border-radius: 16px;
          padding: 40px 35px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          border: 1px solid #f0f0f5;
          transition: all 0.3s ease;
        }

        .contact-info-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(187, 11, 11, 0.08);
          border-color: #bb0b0b30;
        }

        .contact-info-card h3 {
          font-size: 24px;
          font-weight: 700;
          color: #0a1922;
          margin-bottom: 24px;
          position: relative;
          padding-bottom: 12px;
        }

        .contact-info-card h3::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 50px;
          height: 3px;
          background: #bb0b0b;
          border-radius: 3px;
        }

        .contact-detail-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 20px;
          padding: 8px 0;
          transition: transform 0.2s ease;
        }

        .contact-detail-item:hover {
          transform: translateX(6px);
        }

        .contact-icon {
          width: 44px;
          height: 44px;
          min-width: 44px;
          background: #bb0b0b10;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          color: #bb0b0b;
          font-size: 18px;
          flex-shrink: 0;
          transition: 0.3s;
        }

        .contact-detail-item:hover .contact-icon {
          background: #bb0b0b;
          color: #ffffff;
        }

        .contact-detail-item .contact-text {
          font-size: 15px;
          color: #4a4a62;
          line-height: 1.6;
        }

        .contact-detail-item .contact-text strong {
          color: #0a1922;
          font-weight: 600;
        }

        .contact-detail-item a {
          color: #4a4a62;
          text-decoration: none;
          transition: color 0.3s;
        }

        .contact-detail-item a:hover {
          color: #bb0b0b;
        }

        .business-hours {
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid #f0f0f5;
        }

        .business-hours h4 {
          font-size: 16px;
          font-weight: 700;
          color: #0a1922;
          margin-bottom: 12px;
        }

        .business-hours p {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          color: #4a4a62;
          padding: 4px 0;
        }

        .business-hours p span:last-child {
          font-weight: 600;
          color: #0a1922;
        }

        .social-links-contact {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .social-links-contact a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          background: #f0f0f5;
          border-radius: 50%;
          color: #2a2a42;
          font-size: 16px;
          transition: 0.3s;
        }

        .social-links-contact a:hover {
          background: #bb0b0b;
          color: #ffffff;
          transform: translateY(-3px);
        }

        /* ===== MAP CARD ===== */
        .map-card {
          background: #ffffff;
          border-radius: 16px;
          padding: 40px 35px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          border: 1px solid #f0f0f5;
          transition: all 0.3s ease;
        }

        .map-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(187, 11, 11, 0.08);
          border-color: #bb0b0b30;
        }

        .map-card h3 {
          font-size: 24px;
          font-weight: 700;
          color: #0a1922;
          margin-bottom: 24px;
          position: relative;
          padding-bottom: 12px;
        }

        .map-card h3::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 50px;
          height: 3px;
          background: #bb0b0b;
          border-radius: 3px;
        }

        .map-preview {
          background: #f8f9fc;
          border-radius: 12px;
          overflow: hidden;
          margin-bottom: 16px;
          border: 2px solid #f0f0f5;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .map-preview:hover {
          border-color: #bb0b0b;
          transform: scale(1.01);
        }

        .map-placeholder {
          background: linear-gradient(135deg, #f0f0f5, #e8e8f0);
          padding: 60px 20px;
          text-align: center;
        }

        .map-placeholder i {
          font-size: 48px;
          color: #bb0b0b;
          margin-bottom: 12px;
        }

        .map-placeholder p {
          font-weight: 600;
          color: #0a1922;
          margin-top: 8px;
        }

        .map-placeholder .address-text {
          font-size: 14px;
          color: #5a5a72;
          font-weight: 400;
          margin-top: 4px;
        }

        .google-map-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: #bb0b0b;
          color: #ffffff;
          padding: 12px 24px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 15px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
        }

        .google-map-btn:hover {
          background: #9e0909;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(187, 11, 11, 0.25);
          color: #ffffff;
        }

        .map-directions-note {
          font-size: 13px;
          color: #7a7a92;
          margin-top: 12px;
          text-align: center;
        }

        .map-directions-note i {
          color: #bb0b0b;
          margin-right: 6px;
        }

        /* ===== CONTACT FORM ===== */
        .contact-form-card {
          background: #ffffff;
          border-radius: 16px;
          padding: 40px 35px;
          margin-top: 40px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          border: 1px solid #f0f0f5;
          transition: all 0.3s ease;
        }

        .contact-form-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(187, 11, 11, 0.08);
          border-color: #bb0b0b30;
        }

        .contact-form-card h3 {
          font-size: 24px;
          font-weight: 700;
          color: #0a1922;
          margin-bottom: 24px;
          position: relative;
          padding-bottom: 12px;
        }

        .contact-form-card h3::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 50px;
          height: 3px;
          background: #bb0b0b;
          border-radius: 3px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          font-weight: 600;
          font-size: 14px;
          color: #0a1922;
          margin-bottom: 6px;
        }

        .form-group label .required {
          color: #bb0b0b;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 12px 18px;
          border: 2px solid #e0e0e8;
          border-radius: 10px;
          font-size: 15px;
          font-family: inherit;
          transition: all 0.3s ease;
          background: #fafafc;
          color: #1a1a2e;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
          outline: none;
          border-color: #bb0b0b;
          box-shadow: 0 0 0 4px rgba(187, 11, 11, 0.08);
          background: #ffffff;
        }

        .form-group textarea {
          resize: vertical;
          min-height: 120px;
        }

        .form-group select {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M6 8L1 3h10z' fill='%235a5a72'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 16px center;
          padding-right: 40px;
          cursor: pointer;
        }

        .form-group textarea::placeholder,
        .form-group input::placeholder {
          color: #9a9aae;
        }

        .btn-submit {
          background: #bb0b0b;
          color: #ffffff;
          padding: 14px 38px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 16px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .btn-submit:hover {
          background: #9e0909;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(187, 11, 11, 0.25);
          color: #ffffff;
        }

        /* ===== CLIENTS ===== */
        .client-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          align-items: center;
          justify-items: center;
          
        
        }

        .client-logo-item {
          opacity: 1;
          transition: 0.3s;
          filter: grayscale(0.3);
          text-align:center;
          margin-left:65px;
        }

        .client-logo-item:hover {
          opacity: 1;
          filter: grayscale(0);
        }

        .client-logo-item img {
          max-height: 70px;
          object-fit: contain;
          margin-left:110px;
          
          
        }

        /* ===== CTA ===== */
        .cta-wrap {
          display: flex;
          align-items: center;
          gap: 50px;
        }

        .cta-content {
          flex: 1;
        }

        .cta-content h2 {
          font-size: 48px;
          font-weight: 700;
          line-height: 1.1;
        }

        .cta-content h3 {
          font-size: 36px;
          font-weight: 700;
        }

        .cta-content h4 {
          font-size: 22px;
          font-weight: 400;
          margin-bottom: 10px;
        }

        .cta-content .highlight {
          color: #bb0b0b;
        }

        .cta-images {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cta-images img {
          border-radius: 16px;
          width: 100%;
        }

        /* ===== TOAST ===== */
        .toast-message {
          position: fixed;
          bottom: 30px;
          right: 30px;
          background: #0a1922;
          color: #ffffff;
          padding: 16px 28px;
          border-radius: 12px;
          z-index: 9999;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.4s ease;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
          max-width: 90%;
          font-weight: 500;
          border-left: 4px solid #bb0b0b;
        }

        .toast-message.show {
          opacity: 1;
          transform: translateY(0);
        }

        .toast-message.success {
          border-left-color: #28a745;
        }

        .toast-message.error {
          border-left-color: #dc3545;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          .secTitle {
            font-size: 32px;
          }
          .hero-title {
            font-size: 36px;
          }
        }

        @media (max-width: 768px) {
          .container {
            padding: 0 16px;
          }
          .section-padding {
            padding: 50px 0;
          }
          .secTitle {
            font-size: 26px;
          }
          .subTitle {
            font-size: 11px;
            letter-spacing: 1.8px;
          }
          .hero-title {
            font-size: 28px;
          }
          .hero-description {
            font-size: 16px;
          }
          .hero-section {
            padding: 80px 0 60px;
          }
          .contact-info-card,
          .map-card,
          .contact-form-card {
            padding: 24px 20px;
          }
          .contact-info-card h3,
          .map-card h3,
          .contact-form-card h3 {
            font-size: 20px;
          }
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .client-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .cta-content h2 {
            font-size: 34px;
          }
          .cta-content h3 {
            font-size: 26px;
          }
          .cta-content h4 {
            font-size: 18px;
          }
          .berpo_btn {
            padding: 12px 28px;
            font-size: 14px;
          }
          .business-hours p {
            flex-direction: column;
            gap: 2px;
          }
          .toast-message {
            bottom: 20px;
            right: 20px;
            left: 20px;
            max-width: 100%;
            padding: 14px 20px;
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .secTitle {
            font-size: 22px;
          }
          .hero-title {
            font-size: 24px;
          }
          .contact-detail-item {
            gap: 12px;
          }
          .contact-icon {
            width: 38px;
            height: 38px;
            min-width: 38px;
            font-size: 15px;
          }
          .contact-detail-item .contact-text {
            font-size: 14px;
          }
          .map-placeholder {
            padding: 40px 16px;
          }
          .map-placeholder i {
            font-size: 36px;
          }
          .client-grid {
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }
          .btn-submit {
            padding: 12px 24px;
            font-size: 14px;
          }
          .google-map-btn {
            padding: 10px 20px;
            font-size: 14px;
          }
        }
      `}),(0,u.jsx)(`div`,{className:`toast-message ${f?`show`:``} ${n.includes(`✅`)?`success`:n.includes(`⚠️`)||n.includes(`📧`)?`error`:``}`,children:n}),(0,u.jsx)(`section`,{className:`hero-section`,children:(0,u.jsx)(`div`,{className:`container`,children:(0,u.jsxs)(`div`,{className:`text-center`,children:[(0,u.jsx)(`div`,{className:`hero-icon`,children:(0,u.jsx)(`br`,{})}),(0,u.jsxs)(`h1`,{className:`hero-title mt-5`,children:[`Get In `,(0,u.jsx)(`span`,{children:`Touch`})]}),(0,u.jsx)(`p`,{className:`hero-description`,children:`We're here to bring your geospatial vision to life — reach out anytime. Whether you have a project in mind or just want to learn more, we'd love to hear from you.`}),(0,u.jsxs)(`div`,{style:{display:`flex`,gap:`16px`,justifyContent:`center`,flexWrap:`wrap`},children:[(0,u.jsxs)(`a`,{href:`#contact-form`,className:`berpo_btn`,children:[`Send a Message `,(0,u.jsx)(`i`,{className:`fas fa-arrow-right`,style:{marginLeft:`8px`}})]}),(0,u.jsx)(`a`,{href:`#location`,className:`berpo_btn-outline`,children:`Find Us`})]})]})})}),(0,u.jsx)(`section`,{id:`contact`,className:`section-padding`,children:(0,u.jsxs)(`div`,{className:`container`,children:[(0,u.jsxs)(`div`,{className:`text-center`,children:[(0,u.jsx)(`div`,{className:`subTitle`,children:`Contact Us`}),(0,u.jsxs)(`h2`,{className:`secTitle`,children:[`Let's `,(0,u.jsx)(`span`,{children:`Connect`})]}),(0,u.jsx)(`p`,{style:{color:`#5a5a72`,maxWidth:`700px`,margin:`0 auto`},children:`Have a question, project idea, or partnership opportunity? Reach out to us using the form below or through our contact details. We respond within 24 hours.`})]}),(0,u.jsxs)(`div`,{className:`contact-grid`,children:[(0,u.jsxs)(`div`,{className:`contact-info-card`,id:`location`,children:[(0,u.jsx)(`h3`,{children:`Contact Information`}),(0,u.jsxs)(`div`,{className:`contact-detail-item`,children:[(0,u.jsx)(`div`,{className:`contact-icon`,children:(0,u.jsx)(`i`,{className:`fas fa-map-marker-alt`})}),(0,u.jsxs)(`div`,{className:`contact-text`,children:[(0,u.jsx)(`strong`,{children:`Office Address`}),(0,u.jsx)(`br`,{}),`New 533, Old 124, MKN Rd, First floor,`,(0,u.jsx)(`br`,{}),`Alandur, Chennai, Tamil Nadu 600016`]})]}),(0,u.jsxs)(`div`,{className:`contact-detail-item`,children:[(0,u.jsx)(`div`,{className:`contact-icon`,children:(0,u.jsx)(`i`,{className:`fas fa-phone-alt`})}),(0,u.jsxs)(`div`,{className:`contact-text`,children:[(0,u.jsx)(`strong`,{children:`Phone`}),(0,u.jsx)(`br`,{}),(0,u.jsx)(`a`,{href:`tel:+918903138792`,children:`+91 89031 38792`})]})]}),(0,u.jsxs)(`div`,{className:`contact-detail-item`,children:[(0,u.jsx)(`div`,{className:`contact-icon`,children:(0,u.jsx)(`i`,{className:`fas fa-envelope`})}),(0,u.jsxs)(`div`,{className:`contact-text`,children:[(0,u.jsx)(`strong`,{children:`Email`}),(0,u.jsx)(`br`,{}),(0,u.jsx)(`a`,{href:`mailto:sgtsolutionsinfo@gmail.com`,children:`sgtsolutionsinfo@gmail.com`})]})]}),(0,u.jsxs)(`div`,{className:`contact-detail-item`,children:[(0,u.jsx)(`div`,{className:`contact-icon`,children:(0,u.jsx)(`i`,{className:`fas fa-globe`})}),(0,u.jsxs)(`div`,{className:`contact-text`,children:[(0,u.jsx)(`strong`,{children:`Website`}),(0,u.jsx)(`br`,{}),(0,u.jsx)(`a`,{href:`#`,children:`www.sgtsolutions.in`})]})]}),(0,u.jsxs)(`div`,{className:`business-hours`,children:[(0,u.jsxs)(`h4`,{children:[(0,u.jsx)(`i`,{className:`fas fa-clock`,style:{color:`#bb0b0b`,marginRight:`8px`}}),` Business Hours`]}),(0,u.jsxs)(`p`,{children:[(0,u.jsx)(`span`,{children:`Monday - Saturday`}),(0,u.jsx)(`span`,{children:`9:00 AM – 5:00 PM`})]}),(0,u.jsxs)(`p`,{children:[(0,u.jsx)(`span`,{children:`Sunday`}),(0,u.jsx)(`span`,{children:`Closed`})]})]}),(0,u.jsxs)(`div`,{className:`social-links-contact`,children:[(0,u.jsx)(`a`,{href:`https://www.linkedin.com/in/saravani-ramaiya-385b11373/`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`LinkedIn`,children:(0,u.jsx)(`i`,{className:`fab fa-linkedin-in`})}),(0,u.jsx)(`a`,{href:`https://www.facebook.com/profile.php?id=61595828765104`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Facebook`,children:(0,u.jsx)(`i`,{className:`fab fa-facebook-f`})}),(0,u.jsx)(`a`,{href:`https://www.instagram.com/sgtsolutions24/`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Instagram`,children:(0,u.jsx)(`i`,{className:`fab fa-instagram`})})]})]}),(0,u.jsxs)(`div`,{className:`map-card`,children:[(0,u.jsxs)(`h3`,{children:[(0,u.jsx)(`i`,{className:`fas fa-map-pin`,style:{color:`#bb0b0b`,marginRight:`8px`}}),` Our Location`]}),(0,u.jsx)(`div`,{className:`map-preview`,onClick:()=>window.open(`https://www.google.com/maps/search/?api=1&query=124+MKN+Rd+Ramapuram+Alandur+Chennai`,`_blank`),children:(0,u.jsxs)(`div`,{className:`map-placeholder`,children:[(0,u.jsx)(`i`,{className:`fas fa-map-marked-alt`}),(0,u.jsx)(`p`,{children:`SGT Solutions, Alandur`}),(0,u.jsxs)(`div`,{className:`address-text`,children:[(0,u.jsx)(`i`,{className:`fas fa-location-dot`,style:{color:`#bb0b0b`,marginRight:`6px`}}),`124, MKN Rd, Ramapuram, Alandur, Chennai`]})]})}),(0,u.jsxs)(`button`,{className:`google-map-btn`,onClick:()=>window.open(`https://www.google.com/maps/search/?api=1&query=124+MKN+Rd+Ramapuram+Alandur+Chennai`,`_blank`),children:[(0,u.jsx)(`i`,{className:`fab fa-google`}),` Open in Google Maps`]}),(0,u.jsxs)(`p`,{className:`map-directions-note`,children:[(0,u.jsx)(`i`,{className:`fas fa-directions`}),` Click on the map or button for directions`]})]})]}),(0,u.jsxs)(`div`,{className:`contact-form-card`,id:`contact-form`,children:[(0,u.jsxs)(`h3`,{children:[(0,u.jsx)(`i`,{className:`fas fa-paper-plane`,style:{color:`#bb0b0b`,marginRight:`8px`}}),` Send us a Message`]}),(0,u.jsxs)(`form`,{onSubmit:n=>{n.preventDefault();let{name:r,email:i,message:a}=e;if(!r||!i||!a){d(`⚠️ Please fill all required fields.`),p(!0),setTimeout(()=>p(!1),3500);return}if(!i.includes(`@`)){d(`📧 Please enter a valid email address.`),p(!0),setTimeout(()=>p(!1),3500);return}d(`✅ Thanks ${r}! Your message has been sent. Our team will respond within 24 hours.`),p(!0),t({name:``,email:``,phone:``,service:``,message:``}),setTimeout(()=>{p(!1),d(``)},4e3)},children:[(0,u.jsxs)(`div`,{className:`form-row`,children:[(0,u.jsxs)(`div`,{className:`form-group`,children:[(0,u.jsxs)(`label`,{htmlFor:`name`,children:[`Full Name `,(0,u.jsx)(`span`,{className:`required`,children:`*`})]}),(0,u.jsx)(`input`,{type:`text`,id:`name`,value:e.name,onChange:m,placeholder:`John Doe`,required:!0})]}),(0,u.jsxs)(`div`,{className:`form-group`,children:[(0,u.jsxs)(`label`,{htmlFor:`email`,children:[`Email Address `,(0,u.jsx)(`span`,{className:`required`,children:`*`})]}),(0,u.jsx)(`input`,{type:`email`,id:`email`,value:e.email,onChange:m,placeholder:`john@example.com`,required:!0})]})]}),(0,u.jsxs)(`div`,{className:`form-row`,children:[(0,u.jsxs)(`div`,{className:`form-group`,children:[(0,u.jsx)(`label`,{htmlFor:`phone`,children:`Phone Number`}),(0,u.jsx)(`input`,{type:`tel`,id:`phone`,value:e.phone,onChange:m,placeholder:`+91 98765 43210`})]}),(0,u.jsxs)(`div`,{className:`form-group`,children:[(0,u.jsx)(`label`,{htmlFor:`service`,children:`Service Interest`}),(0,u.jsxs)(`select`,{id:`service`,value:e.service,onChange:m,children:[(0,u.jsx)(`option`,{value:``,children:`Select a Service`}),(0,u.jsx)(`option`,{value:`web-gis`,children:`Web GIS Development`}),(0,u.jsx)(`option`,{value:`mobile-gis`,children:`Mobile GIS App`}),(0,u.jsx)(`option`,{value:`geo-property`,children:`Spatial Revenue Intelligence System`}),(0,u.jsx)(`option`,{value:`lidar`,children:`LiDAR / Drone Survey`}),(0,u.jsx)(`option`,{value:`photogrammetry`,children:`Photogrammetry`}),(0,u.jsx)(`option`,{value:`2d-mapping`,children:`2D Mapping`}),(0,u.jsx)(`option`,{value:`consultancy`,children:`Consultancy Services`}),(0,u.jsx)(`option`,{value:`web-dev`,children:`Website Development`}),(0,u.jsx)(`option`,{value:`other`,children:`Other`})]})]})]}),(0,u.jsxs)(`div`,{className:`form-group`,children:[(0,u.jsxs)(`label`,{htmlFor:`message`,children:[`Your Message `,(0,u.jsx)(`span`,{className:`required`,children:`*`})]}),(0,u.jsx)(`textarea`,{id:`message`,value:e.message,onChange:m,placeholder:`Tell us about your project or query...`,required:!0})]}),(0,u.jsxs)(`button`,{type:`submit`,className:`btn-submit`,children:[`Send Inquiry `,(0,u.jsx)(`i`,{className:`fas fa-arrow-right`})]})]})]})]})}),(0,u.jsx)(`section`,{className:`section-padding bg-light`,children:(0,u.jsxs)(`div`,{className:`container`,children:[(0,u.jsxs)(`div`,{className:`text-center`,children:[(0,u.jsx)(`div`,{className:`subTitle`,children:`Trusted Partners`}),(0,u.jsxs)(`h2`,{className:`secTitle`,children:[`Our `,(0,u.jsx)(`span`,{children:`Clients`})]})]}),(0,u.jsx)(`br`,{}),(0,u.jsxs)(`div`,{className:`row`,children:[(0,u.jsx)(`div`,{className:`col-md-4`,children:(0,u.jsxs)(`div`,{className:`client-logo-item`,children:[(0,u.jsx)(`img`,{src:o,alt:`Client`}),(0,u.jsx)(`p`,{children:`Coimbatore Municipal Corporation`})]})}),(0,u.jsx)(`div`,{className:`col-md-4`,children:(0,u.jsxs)(`div`,{className:`client-logo-item`,children:[(0,u.jsx)(`img`,{src:a,alt:`Client`}),(0,u.jsx)(`p`,{children:`Marutham Foundation`})]})}),(0,u.jsx)(`div`,{className:`col-md-4`,children:(0,u.jsxs)(`div`,{className:`client-logo-item`,children:[(0,u.jsx)(`img`,{src:s,alt:`Client`}),(0,u.jsx)(`p`,{children:`Chennai Metro Water Supply`})]})})]})]})}),(0,u.jsx)(`section`,{className:`section-padding bg-dark`,children:(0,u.jsx)(`div`,{className:`container`,children:(0,u.jsxs)(`div`,{className:`cta-wrap`,children:[(0,u.jsxs)(`div`,{className:`cta-content`,children:[(0,u.jsxs)(`h4`,{children:[`We're `,(0,u.jsx)(`span`,{className:`highlight`,children:`Creative`})]}),(0,u.jsx)(`h2`,{children:`Geospatial`}),(0,u.jsxs)(`h3`,{children:[(0,u.jsx)(`span`,{className:`highlight`,children:`Solutions`}),` Agency`]}),(0,u.jsx)(`p`,{style:{color:`#b0b0c8`,margin:`16px 0 24px`,maxWidth:`90%`},children:`Ready to transform your ideas into reality? Let's start a conversation today.`}),(0,u.jsx)(`a`,{href:`#contact-form`,className:`berpo_btn`,children:`Start a Project`})]}),(0,u.jsxs)(`div`,{className:`cta-images`,children:[(0,u.jsx)(`img`,{src:r,alt:`CTA`}),(0,u.jsx)(`img`,{src:i,alt:`CTA`})]})]})})})]})};export{d as default};