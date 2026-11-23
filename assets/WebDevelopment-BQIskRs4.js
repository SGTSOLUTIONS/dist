import{D as e,O as t,b as n}from"./index-CVjoDcyy.js";import{n as r,t as i}from"./4-B86hCahA.js";import{t as a}from"./1-44gnp8TW.js";import{t as o}from"./about-DjVdph96.js";var s=t(e(),1),c=`/assets/blog1-BhGGhx91.WEBP`,l=`/assets/blog2-HlvemhP9.WEBP`,u=`/assets/blog3-judGntQW.WEBP`,d=`/assets/bg-BDGDtqmn.WEBP`,f=`/assets/1-DcwbZwej.jpg`,p=`/assets/2-DPZoflz-.jpg`,m=`/assets/3-05NRfrNs.jpg`,h=`/assets/4-CukMg599.jpg`,g=`/assets/5-QqeegXU8.png`,_=`/assets/6-CT108pzq.jpg`,v=n(),y=[{id:1,icon:`fa-laptop-code`,title:`Custom Website Design`,description:`Fully responsive, mobile-first websites that reflect your brand identity. Clean UI/UX, intuitive navigation, and conversion-focused layouts.`,image:f,link:`/services/web-development/design`},{id:2,icon:`fa-cart-shopping`,title:`E-Commerce Solutions`,description:`Secure online stores with product catalogs, payment gateways, inventory management, and order tracking — built on WooCommerce or custom solutions.`,image:p,link:`/services/web-development/ecommerce`},{id:3,icon:`fa-database`,title:`Web GIS & Mapping Portals`,description:`Interactive map dashboards, spatial data visualization, and location-based services using Leaflet, Mapbox GL, OpenLayers, or Esri JS API.`,image:m,link:`/services/web-development/webgis`},{id:4,icon:`fa-tachometer-alt`,title:`CMS Development`,description:`WordPress, custom admin panels, or headless CMS — you control your content. Easy updates without touching code.`,image:h,link:`/services/web-development/cms`},{id:5,icon:`fa-chart-line`,title:`Web Applications & Dashboards`,description:`Custom business tools, data dashboards, client portals, and internal systems with real-time updates and role-based access.`,image:g,link:`/services/web-development/applications`},{id:6,icon:`fa-search`,title:`SEO & Performance Optimization`,description:`Fast load times, Core Web Vitals compliance, meta tagging, and structured data — get discovered and keep users engaged.`,image:_,link:`/services/web-development/seo`}],b=[{id:1,title:`AI Is Transforming the Future of Website Development`,date:`October 22, 2026`,author:`Keesler Smith`,img:c},{id:2,title:`Google Introduces New Tools for Building Modern Web Applications`,date:`May 19, 2026`,author:`Keesler Smith`,img:l},{id:3,title:`Critical PHP Security Updates Highlight the Importance of Website Maintenance`,date:`October 21, 2026`,author:`Keesler Smith`,img:u}],x=()=>{let[e,t]=(0,s.useState)(0),[n,c]=(0,s.useState)(`design`),[l,u]=(0,s.useState)(1),[f,p]=(0,s.useState)(!1),[m,h]=(0,s.useState)({name:``,email:``,message:``}),[g,_]=(0,s.useState)(``),x=e=>{h({...m,[e.target.id]:e.target.value})};return(0,v.jsxs)(`div`,{className:`service-page`,children:[(0,v.jsx)(`style`,{children:`
        /* ===== GLOBAL RESET & BASE ===== */
        .service-page * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .service-page {
          font-family: 'Poppins', 'Roboto', sans-serif;
          background: #ffffff;
          color: #1a1a2e;
          line-height: 1.7;
          overflow-x: hidden;
        }

        .service-page a {
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .service-page img {
          max-width: 100%;
          height: auto;
          display: block;
        }

     .service-page .container {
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
          background: url(${d}) center/cover;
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

        /* ===== SERVICE CARDS ===== */
        .service-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 30px;
            margin-top: 40px;
        }

        .service_item_01 {
          width: 100%;
          height: 450px; /* Change box height here */
          background: #fff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,.06);
          transition: all .35s ease;
          border: 1px solid #f0f0f5;
        }

        .service_item_01:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px rgba(187, 11, 11, 0.10);
          border-color: #bb0b0b30;
        }

        .service_item_01 .siThumb {
          position: relative;
          overflow: hidden;
          height: 220px;
        }

        .service_item_01 .siThumb img {
          width: 100%;
          height: 100%;
          object-fit: fill;
          transition: transform 0.5s ease;
        }

        .service_item_01:hover .siThumb img {
          transform: scale(1.05);
        }

     
        .service_item_01 .sitem_con {
          padding: 29px 0px 28px;
          text-align: center;
        }

        .service_item_01 .ibMeta {
           width:60px;
           height:60px;
           border-radius:50%;
           display:flex;
           align-items:center;
           justify-content:center;
           margin:px auto 16px;
           font-size:26px;
           color:#bb0b0b;
           transition:.3s;
           background:#fff;
           box-shadow:0 4px 15px rgba(187,11,11,.12)
        }

        .service_item_01:hover .ibMeta {
           background: #8f0808;
           color: #fff;
        }

        .service_item_01 h3 {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .service_item_01 h3 a {
          color: #0a1922;
        }

        .service_item_01 h3 a:hover {
          color: #bb0b0b;
        }

        .service_item_01 p {
          color: #5a5a72;
          font-size: 15px;
          margin-bottom: 0;
          margin-left:0; !important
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

        /* ===== ACHIEVEMENT ===== */
        .achievement-wrap {
          display: flex;
          align-items: center;
          gap: 50px;
        }

        .achievement-content {
          flex: 1;
        }

        .achievement-image {
          flex: 1;
          position: relative;
        }

        .achievement-image img {
          border-radius: 20px;
        }

        .client-badge {
          position: absolute;
          bottom: 20px;
          right: 20px;
          background: #fff;
          padding: 20px 28px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          text-align: center;
        }

        .client-badge h2 {
          font-size: 42px;
          font-weight: 800;
          color: #bb0b0b;
        }

        .client-badge h5 {
          font-size: 14px;
          color: #5a5a72;
          font-weight: 500;
        }

        .listItem {
          list-style: none;
          padding: 0;
          margin: 20px 0 28px;
        }

        .listItem li {
          padding: 10px 0;
          font-size: 16.5px;
          color: #4a4a62;
        }

        .listItem li i {
          color: #bb0b0b;
          margin-right: 12px;
        }

        .text-light .listItem li {
          color: #d0d0dd;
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
          opacity: 0.6;
          transition: 0.3s;
          filter: grayscale(0.3);
        }

        .client-logo-item:hover {
          opacity: 1;
          filter: grayscale(0);
        }

        .client-logo-item img {
          max-height: 70px;
          object-fit: contain;
        }

        /* ===== TABS ===== */
        .beproTab {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 30px;
          border-bottom: 2px solid #eee;
          padding-bottom: 4px;
        }

        .beproTab .nav-link {
          padding: 10px 28px;
          background: transparent;
          border: none;
          font-weight: 600;
          color: #5a5a72;
          border-radius: 30px;
          font-size: 15px;
          cursor: pointer;
          transition: 0.3s;
        }

        .beproTab .nav-link.active {
          background: #bb0b0b;
          color: #fff;
        }

        .beproTab .nav-link:hover:not(.active) {
          background: #f0f0f5;
        }

        .tab-pane {
          display: none;
          animation: fadeUp 0.4s ease;
        }

        .tab-pane.active {
          display: block;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .tab-content-inner {
          display: flex;
          align-items: center;
          gap: 40px;
        }

        .tab-content-inner .text-col {
          flex: 1;
        }

        .tab-content-inner .img-col {
          flex: 1;
        }

        .tab-content-inner .img-col img {
          border-radius: 16px;
          width: 100%;
        }

        /* ===== TEAM ===== */
        .team-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 28px;
          margin-top: 30px;
        }

        .team_01 {
          text-align: center;
          background: #fff;
          border-radius: 16px;
          padding: 20px 16px 24px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
          transition: 0.3s;
        }

        .team_01:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 32px rgba(0, 0, 0, 0.06);
        }

        .team_01 img {
          border-radius: 12px;
          width: 100%;
          aspect-ratio: 1/1;
          object-fit: cover;
        }

        .team_01 h3 {
          font-size: 18px;
          font-weight: 600;
          margin-top: 14px;
          margin-bottom: 2px;
        }

        .team_01 h3 a {
          color: #0a1922;
        }

        .team_01 p {
          color: #7a7a92;
          font-size: 14px;
        }

        .tm_social {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 10px;
        }

        .tm_social a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          background: #f0f0f5;
          border-radius: 50%;
          color: #2a2a42;
          font-size: 14px;
          transition: 0.3s;
        }

        .tm_social a:hover {
          background: #bb0b0b;
          color: #fff;
        }

        /* ===== TESTIMONIALS ===== */
        .testimonial-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-top: 30px;
        }

        .testiItem01 {
          background: #fff;
          padding: 30px 28px;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }

        .testiItem01 h5 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .testiItem01 .quotation {
          font-size: 15px;
          color: #4a4a62;
          font-style: italic;
          line-height: 1.8;
        }

        .ts_author {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 18px;
        }

        .ts_author img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
        }

        .ts_author h5 {
          margin: 0;
          font-size: 17px;
        }

        .ts_author span {
          color: #7a7a92;
          font-size: 14px;
        }

        .testimonial-controls {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 24px;
        }

        .testimonial-controls button {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: none;
          background: #d0d0dd;
          cursor: pointer;
          transition: 0.3s;
          padding: 0;
        }

        .testimonial-controls button.active {
          background: #bb0b0b;
          width: 36px;
          border-radius: 20px;
        }

        /* ===== ACCORDION ===== */
        .accordion {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .accordion-item {
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
        }

        .accordion-header {
          padding: 16px 22px;
          background: #f8f9fc;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: 0.3s;
          border: none;
          width: 100%;
          text-align: left;
          font-size: 16px;
          color: #0a1922;
        }

        .accordion-header:hover {
          background: #f0f1f8;
        }

        .accordion-header i {
          color: #bb0b0b;
          margin-right: 10px;
        }

        .accordion-header .arrow {
          transition: 0.3s;
          font-size: 14px;
          color: #7a7a92;
        }

        .accordion-header.active .arrow {
          transform: rotate(180deg);
        }

        .accordion-body {
          padding: 0 22px 20px;
          display: none;
          color: #4a4a62;
          font-size: 15px;
        }

        .accordion-body.open {
          display: block;
        }

        /* ===== BLOG ===== */
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
          margin-top: 30px;
        }

        .blogItem01 {
          background: #fff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
          transition: 0.3s;
        }

        .blogItem01:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.06);
        }

        .blogThumb img {
          width: 100%;
          aspect-ratio: 16/10;
          object-fit: cover;
        }

        .blogContent {
          padding: 20px 22px 24px;
        }

        .blogContent .bmeta {
          font-size: 13px;
          color: #7a7a92;
          display: inline-block;
          margin-bottom: 8px;
        }

        .blogContent .bmeta i {
          margin-right: 6px;
        }

        .blogContent h3 {
          font-size: 18px;
          font-weight: 600;
          line-height: 1.4;
          margin-bottom: 12px;
        }

        .blogContent h3 a {
          color: #0a1922;
        }

        .blogContent h3 a:hover {
          color: #bb0b0b;
        }

        .bpcon {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 14px;
          border-top: 1px solid #eee;
        }

        .bpcon .author {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #2a2a42;
          font-size: 14px;
        }

        .bpcon .author img {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }

        .bpcon a:last-child {
          color: #7a7a92;
          font-size: 18px;
        }

        .bpcon a:last-child:hover {
          color: #bb0b0b;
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

        /* ===== MODAL ===== */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .modal-content {
          background: #fff;
          border-radius: 20px;
          max-width: 600px;
          width: 100%;
          padding: 40px;
          position: relative;
          max-height: 90vh;
          overflow-y: auto;
        }

        .modal-close {
          position: absolute;
          top: 16px;
          right: 20px;
          background: none;
          border: none;
          font-size: 28px;
          cursor: pointer;
          color: #7a7a92;
          transition: 0.3s;
        }

        .modal-close:hover {
          color: #bb0b0b;
          transform: rotate(90deg);
        }

        .modal-content .subTitle {
          font-size: 14px;
        }

        .modal-content .secTitle {
          font-size: 28px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          font-weight: 600;
          margin-bottom: 6px;
          color: #0a1922;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e0e0e8;
          border-radius: 10px;
          font-size: 15px;
          transition: 0.3s;
          font-family: inherit;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #bb0b0b;
          box-shadow: 0 0 0 4px rgba(187, 11, 11, 0.1);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 100px;
        }

        .feedback-message {
          padding: 12px 16px;
          border-radius: 10px;
          margin-bottom: 16px;
          font-weight: 500;
        }

        .feedback-message.success {
          background: #d4edda;
          color: #155724;
        }

        .feedback-message.error {
          background: #f8d7da;
          color: #721c24;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 1024px) {
          .service-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .team-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .blog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .testimonial-grid {
            grid-template-columns: 1fr;
          }
          .achievement-wrap {
            flex-direction: column;
          }
          .cta-wrap {
            flex-direction: column;
          }
          .tab-content-inner {
            flex-direction: column;
          }
          .secTitle {
            font-size: 32px;
          }
          .hero-title {
            font-size: 36px;
          }
          .service_item_01 .siThumb {
            height: 180px;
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
          .service-grid {
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }
          .service_item_01 .siThumb {
            height: 150px;
          }
          .service_item_01 .sitem_con {
            padding: 16px 14px 20px;
          }
          .service_item_01 h3 {
            font-size: 16px;
          }
          .service_item_01 p {
            font-size: 13px;
          }
          .service_item_01 .ibMeta {
            width: 50px;
            height: 50px;
            font-size: 20px;
            margin: -30px auto 12px;
          }
          .client-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .team-grid {
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }
          .blog-grid {
            grid-template-columns: 1fr;
          }
          .beproTab .nav-link {
            padding: 8px 18px;
            font-size: 13px;
          }
          .client-badge {
            position: relative;
            bottom: auto;
            right: auto;
            margin-top: -20px;
            padding: 16px 20px;
          }
          .client-badge h2 {
            font-size: 32px;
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
          .testiItem01 {
            padding: 20px 18px;
          }
          .accordion-header {
            font-size: 14px;
            padding: 14px 16px;
          }
          .accordion-body {
            font-size: 14px;
            padding: 0 16px 16px;
          }
          .ts_author img {
            width: 50px;
            height: 50px;
          }
          .team_01 {
            padding: 14px 10px;
          }
          .team_01 h3 {
            font-size: 15px;
          }
          .tm_social a {
            width: 32px;
            height: 32px;
            font-size: 12px;
          }
          .blogContent h3 {
            font-size: 16px;
          }
          .modal-content {
            padding: 24px;
          }
        }

        @media (max-width: 480px) {
          .service-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .service_item_01 .siThumb {
            height: 200px;
          }
          .team-grid {
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }
          .client-grid {
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }
          .secTitle {
            font-size: 22px;
          }
          .hero-title {
            font-size: 24px;
          }
          .beproTab .nav-link {
            padding: 6px 14px;
            font-size: 12px;
          }
          .berpo_btn {
            padding: 10px 22px;
            font-size: 13px;
          }
          .testimonial-grid {
            gap: 20px;
          }
          .cta-content h2 {
            font-size: 28px;
          }
          .cta-content h3 {
            font-size: 22px;
          }
        }
        /* ===== WEB DEVELOPMENT MOBILE SERVICE ICON ALIGNMENT ===== */
        /* Center each service icon over the bottom edge of its image. */
        @media (max-width: 767.98px) {
          .service-page .service_item_01 .sitem_con {
            text-align: center !important;
          }

          .service-page .service_item_01 .sitem_con .ibMeta {
            position: relative !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            width: 50px !important;
            height: 50px !important;
            margin: -30px auto 12px auto !important;
            margin-left: auto !important;
            margin-right: auto !important;
            left: auto !important;
            right: auto !important;
            float: none !important;
            transform: none !important;
            z-index: 5 !important;
          }
        }

        /* ===== WEB DEVELOPMENT CTA: SAME APPROVED MOBILE GIS / WEBGIS LAYOUT ===== */
        /* Mobile only: text left, dotted-arrow graphic and images right. */
        @media (max-width: 767.98px) {
          .service-page .webdevelopment-cta-layout .cta-wrap {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            gap: 8px !important;
            width: 100%;
            text-align: left !important;
          }

          .service-page .webdevelopment-cta-layout .cta-content {
            width: 54% !important;
            max-width: 54% !important;
            flex: 0 0 54% !important;
            min-width: 0;
            text-align: left !important;
          }

          .service-page .webdevelopment-cta-layout .cta-content h4,
          .service-page .webdevelopment-cta-layout .cta-content h2,
          .service-page .webdevelopment-cta-layout .cta-content h3 {
            text-align: left !important;
            overflow-wrap: normal;
          }

          .service-page .webdevelopment-cta-layout .cta-content h4 {
            font-size: 12px !important;
            line-height: 1.25 !important;
          }

          .service-page .webdevelopment-cta-layout .cta-content h2 {
            font-size: 21px !important;
            line-height: 1.12 !important;
          }

          .service-page .webdevelopment-cta-layout .cta-content h3 {
            font-size: 18px !important;
            line-height: 1.15 !important;
          }

          .service-page .webdevelopment-cta-layout .cta-content p {
            max-width: 100% !important;
            margin: 10px 0 12px !important;
            font-size: 12px !important;
            line-height: 1.55 !important;
            text-align: left !important;
          }

          .service-page .webdevelopment-cta-layout .cta-content .berpo_btn {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            margin-top: 8px !important;
            padding: 7px 11px !important;
            font-size: 10px !important;
            line-height: 1.2 !important;
            white-space: normal;
          }

          .service-page .webdevelopment-cta-layout .cta-images {
            position: relative !important;
            width: 44% !important;
            max-width: 44% !important;
            height: 145px !important;
            flex: 0 0 44% !important;
            display: block !important;
            margin: 0 !important;
            padding: 0 !important;
            min-width: 0;
          }

          .service-page .webdevelopment-cta-layout .cta-images img {
            position: absolute !important;
            display: block !important;
            max-width: none !important;
            height: auto !important;
            margin: 0 !important;
            object-fit: contain !important;
          }

          .service-page .webdevelopment-cta-layout .cta-images img:first-child {
            width: 100% !important;
            top: 0 !important;
            right: 0 !important;
            z-index: 1;
          }

          .service-page .webdevelopment-cta-layout .cta-images img:last-child {
            width: 92% !important;
            right: 0 !important;
            bottom: 0 !important;
            z-index: 2;
            border-radius: 10px !important;
          }
        }

        @media (max-width: 380px) {
          .service-page .webdevelopment-cta-layout .cta-content h4 { font-size: 11px !important; }
          .service-page .webdevelopment-cta-layout .cta-content h2 { font-size: 18px !important; }
          .service-page .webdevelopment-cta-layout .cta-content h3 { font-size: 16px !important; }
          .service-page .webdevelopment-cta-layout .cta-images { height: 125px !important; }
          .service-page .webdevelopment-cta-layout .cta-content .berpo_btn {
            padding: 6px 9px !important;
            font-size: 9px !important;
          }
        }

      `}),(0,v.jsx)(`section`,{className:`hero-section`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsxs)(`h1`,{className:`hero-title mt-5`,children:[`Website `,(0,v.jsx)(`span`,{children:`Development`})]}),(0,v.jsx)(`p`,{className:`hero-description`,children:`Custom websites, web applications, and digital platforms — modern, responsive, and built for performance. From corporate sites to complex geospatial web portals.`}),(0,v.jsxs)(`div`,{style:{display:`flex`,gap:`16px`,justifyContent:`center`,flexWrap:`wrap`},children:[(0,v.jsxs)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,children:[`Start Your Web Project `,(0,v.jsx)(`i`,{className:`fas fa-arrow-right`,style:{marginLeft:`8px`}})]}),(0,v.jsx)(`a`,{href:`#features`,className:`berpo_btn-outline`,children:`Explore Services`})]})]})})}),(0,v.jsx)(`section`,{id:`features`,className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Web Development Services`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Digital Experiences `,(0,v.jsx)(`span`,{children:`Engineered`}),` for Impact`]}),(0,v.jsx)(`p`,{style:{color:`#5a5a72`,maxWidth:`700px`,margin:`0 auto`},children:`Your website is your digital headquarters. We build fast, secure, and scalable web solutions tailored to your brand and business goals. Whether you need a showcase site, an e-commerce platform, or a data-driven web GIS portal — we deliver code that works.`})]}),(0,v.jsx)(`div`,{className:`service-grid`,children:y.map(e=>(0,v.jsxs)(`div`,{className:`service_item_01`,children:[(0,v.jsx)(`div`,{className:`siThumb`,children:(0,v.jsx)(`img`,{src:e.image,alt:e.title})}),(0,v.jsxs)(`div`,{className:`sitem_con`,children:[(0,v.jsx)(`div`,{className:`ibMeta`,children:(0,v.jsx)(`i`,{className:`fas ${e.icon}`})}),(0,v.jsx)(`h3`,{children:e.title}),(0,v.jsx)(`p`,{children:e.description})]})]},e.id))}),(0,v.jsx)(`div`,{className:`text-center mt-5`,children:(0,v.jsxs)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,children:[`Discuss Your Project `,(0,v.jsx)(`i`,{className:`fas fa-arrow-right`,style:{marginLeft:`8px`}})]})})]})}),(0,v.jsx)(`section`,{className:`section-padding bg-light`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`achievement-wrap`,children:[(0,v.jsxs)(`div`,{className:`achievement-content`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Our Impact`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Web Development `,(0,v.jsx)(`span`,{children:`Excellence`})]}),(0,v.jsx)(`p`,{style:{color:`#4a4a62`,marginBottom:`16px`},children:`Delivering cutting-edge web solutions that combine stunning design, robust functionality, and seamless user experiences for clients across industries.`}),(0,v.jsxs)(`ul`,{className:`listItem`,children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Custom website design`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` E-Commerce solutions`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Web GIS & mapping portals`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Web applications & dashboards`]})]}),(0,v.jsx)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,children:`Start Your Web Project`})]}),(0,v.jsxs)(`div`,{className:`achievement-image`,children:[(0,v.jsx)(`img`,{src:a,alt:`Achievement`}),(0,v.jsxs)(`div`,{className:`client-badge`,children:[(0,v.jsxs)(`h2`,{children:[`85`,(0,v.jsx)(`sup`,{children:`+`})]}),(0,v.jsx)(`h5`,{children:`Web Projects Delivered`})]})]})]})})}),(0,v.jsx)(`section`,{className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Solutions`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Our `,(0,v.jsx)(`span`,{children:`Web`}),` Capabilities`]})]}),(0,v.jsxs)(`div`,{className:`beproTab`,children:[(0,v.jsx)(`button`,{className:`nav-link ${n===`design`?`active`:``}`,onClick:()=>c(`design`),children:`Web Design`}),(0,v.jsx)(`button`,{className:`nav-link ${n===`webgis`?`active`:``}`,onClick:()=>c(`webgis`),children:`Web GIS`}),(0,v.jsx)(`button`,{className:`nav-link ${n===`apps`?`active`:``}`,onClick:()=>c(`apps`),children:`Web Apps`})]}),(0,v.jsxs)(`div`,{className:`tab-content`,children:[(0,v.jsx)(`div`,{className:`tab-pane ${n===`design`?`active`:``}`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`Custom `,(0,v.jsx)(`span`,{children:`Web Design`})]}),(0,v.jsx)(`p`,{children:`Fully responsive, mobile-first websites that reflect your brand identity. Clean UI/UX, intuitive navigation, and conversion-focused layouts.`}),(0,v.jsx)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Start Your Design`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:o,alt:`Web Design`})})]})}),(0,v.jsx)(`div`,{className:`tab-pane ${n===`webgis`?`active`:``}`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`Web GIS `,(0,v.jsx)(`span`,{children:`& Mapping`})]}),(0,v.jsx)(`p`,{children:`Interactive map dashboards, spatial data visualization, and location-based services using Leaflet, Mapbox GL, OpenLayers, or Esri JS API.`}),(0,v.jsx)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Build Your Web GIS`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:o,alt:`Web GIS`})})]})}),(0,v.jsx)(`div`,{className:`tab-pane ${n===`apps`?`active`:``}`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`Web Apps `,(0,v.jsx)(`span`,{children:`& Dashboards`})]}),(0,v.jsx)(`p`,{children:`Custom business tools, data dashboards, client portals, and internal systems with real-time updates and role-based access.`}),(0,v.jsx)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Build Your App`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:o,alt:`Web Apps`})})]})})]})]})}),(0,v.jsx)(`section`,{className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Insights`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Latest `,(0,v.jsx)(`span`,{children:`Web`}),` Articles`]})]}),(0,v.jsx)(`div`,{className:`blog-grid`,children:b.map(e=>(0,v.jsxs)(`div`,{className:`blogItem01`,children:[(0,v.jsx)(`div`,{className:`blogThumb`,children:(0,v.jsx)(`img`,{src:e.img,alt:e.title})}),(0,v.jsxs)(`div`,{className:`blogContent`,children:[(0,v.jsxs)(`span`,{className:`bmeta`,children:[(0,v.jsx)(`i`,{className:`fas fa-calendar-alt`}),` `,e.date]}),(0,v.jsx)(`h3`,{children:e.title})]})]},e.id))})]})}),(0,v.jsx)(`section`,{className:`section-padding bg-dark webdevelopment-cta-layout`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`cta-wrap`,children:[(0,v.jsxs)(`div`,{className:`cta-content`,children:[(0,v.jsxs)(`h4`,{children:[`We're `,(0,v.jsx)(`span`,{className:`highlight`,children:`Creative`})]}),(0,v.jsx)(`h2`,{children:`Web Development`}),(0,v.jsxs)(`h3`,{children:[(0,v.jsx)(`span`,{className:`highlight`,children:`Solutions`}),` Agency`]}),(0,v.jsx)(`p`,{style:{color:`#b0b0c8`,margin:`16px 0 24px`,maxWidth:`90%`},children:`Ready to transform your digital presence with a custom web solution?`}),(0,v.jsx)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,children:`Start Your Web Project`})]}),(0,v.jsxs)(`div`,{className:`cta-images`,children:[(0,v.jsx)(`img`,{src:r,alt:`CTA`}),(0,v.jsx)(`img`,{src:i,alt:`CTA`})]})]})})}),f&&(0,v.jsx)(`div`,{className:`modal-overlay`,onClick:()=>p(!1),children:(0,v.jsxs)(`div`,{className:`modal-content`,onClick:e=>e.stopPropagation(),children:[(0,v.jsx)(`button`,{className:`modal-close`,onClick:()=>p(!1),children:`×`}),(0,v.jsxs)(`div`,{className:`text-center mb-4`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Web Development Inquiry`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Start Your `,(0,v.jsx)(`span`,{children:`Web Project`})]}),(0,v.jsx)(`p`,{style:{color:`#5a5a72`},children:`Tell us about your website needs — type of site, features, timeline, and budget range.`})]}),g&&(0,v.jsx)(`div`,{className:`feedback-message ${g.includes(`✅`)?`success`:`error`}`,children:g}),(0,v.jsxs)(`form`,{onSubmit:e=>{e.preventDefault();let{name:t,email:n}=m;if(!t||!n){_(`❌ Please provide name and email.`);return}if(!n.includes(`@`)){_(`❌ Valid email required.`);return}_(`✅ Thanks ${t}! A web development specialist will contact ${n} within 24h with portfolio samples and a custom quote.`),h({name:``,email:``,message:``}),setTimeout(()=>{p(!1),_(``)},2800)},children:[(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`name`,children:`Full Name *`}),(0,v.jsx)(`input`,{type:`text`,id:`name`,value:m.name,onChange:x,placeholder:`John Doe`,required:!0})]}),(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`email`,children:`Email Address *`}),(0,v.jsx)(`input`,{type:`email`,id:`email`,value:m.email,onChange:x,placeholder:`john@example.com`,required:!0})]}),(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`message`,children:`Project Details`}),(0,v.jsx)(`textarea`,{id:`message`,value:m.message,onChange:x,placeholder:`Tell us about your website needs, features, and timeline...`})]}),(0,v.jsxs)(`button`,{type:`submit`,className:`berpo_btn`,style:{width:`100%`},children:[`Submit Inquiry `,(0,v.jsx)(`i`,{className:`fas fa-paper-plane`,style:{marginLeft:`8px`}})]})]})]})})]})};export{x as default};