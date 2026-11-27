import{D as e,O as t,b as n}from"./index-JnJ2oTOU.js";import{n as r,t as i}from"./4-B86hCahA.js";import{t as a}from"./1-44gnp8TW.js";import{t as o}from"./about-DjVdph96.js";var s=t(e(),1),c=`/assets/blog1-sEBtBc8O.WEBP`,l=`/assets/blog2-C3mecXEw.WEBP`,u=`/assets/blog3-DUaMFSSm.WEBP`,d=`/assets/bg-BCB3otKR.WEBP`,f=`/assets/1-BqnfeCL0.WEBP`,p=`/assets/2-AKLG0xV8.jpg`,m=`/assets/3-mHMN5b26.jpg`,h=`/assets/4-C-_KpRyY.jpg`,g=`/assets/5-BBdE6Ciz.jpg`,_=`/assets/6-UDWvs0Kz.png`,v=n(),y=[{id:1,icon:`fa-chart-line`,title:`RTK/PPK Drone Surveys`,description:`Real-time kinematic and post-processed kinematic drones eliminate ground control points. Achieve 2 cm horizontal & 3 cm vertical accuracy for large-scale mapping.`,image:f,link:`/services/drone-survey/rtk`},{id:2,icon:`fa-cubes`,title:`LiDAR & Photogrammetry`,description:`High-density point clouds, 3D mesh models, and orthomosaics. Penetrate vegetation with drone LiDAR for topographic surveys under canopy.`,image:p,link:`/services/drone-survey/lidar`},{id:3,icon:`fa-satellite-dish`,title:`DGPS Ground Control`,description:`Network RTK, static GNSS, and real-time corrections using Trimble, Leica, or Eos receivers. Establish survey monuments with millimeter precision.`,image:m,link:`/services/drone-survey/dgps`},{id:4,icon:`fa-mountain`,title:`Volume & Cut-Fill Analysis`,description:`Stockpile volumetrics, mine pit surveys, and construction earthwork calculations delivered as interactive 3D reports and GIS-ready surfaces.`,image:h,link:`/services/drone-survey/volume`},{id:5,icon:`fa-border-all`,title:`Cadastral & Boundary`,description:`Legal boundary retracement, easement mapping, and ALTA/NSPS surveys using hybrid drone + rover methods for complex terrains.`,image:g,link:`/services/drone-survey/cadastral`},{id:6,icon:`fa-chart-pie`,title:`Inspection & Asset Mapping`,description:`Powerline sag, pipeline corridors, solar farm inspections, and infrastructure deformation monitoring with automated change detection.`,image:_,link:`/services/drone-survey/inspection`}],b=[{id:1,title:`ideaForge Secures Survey of India Drone Mapping Order`,date:`October 13, 2026`,author:`Keesler Smith`,img:c},{id:2,title:`RTK and PPK Improve Precision in Drone Surveys`,date:`April 24, 2026`,author:`Keesler Smith`,img:l},{id:3,title:`Trimble Introduces Smart Target with Integrated GNSS`,date:`September 15, 2026`,author:`Keesler Smith`,img:u}],x=()=>{let[e,t]=(0,s.useState)(0),[n,c]=(0,s.useState)(`rtk`),[l,u]=(0,s.useState)(1),[f,p]=(0,s.useState)(!1),[m,h]=(0,s.useState)({name:``,email:``,message:``}),[g,_]=(0,s.useState)(``),x=e=>{h({...m,[e.target.id]:e.target.value})};return(0,v.jsxs)(`div`,{className:`service-page`,children:[(0,v.jsx)(`style`,{children:`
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
        /* ===== MOBILE-ONLY LAYOUT: SAME AS APPROVED MOBILE GIS / WEBGIS ===== */
        /* Desktop card styles remain unchanged. Only mobile icon positioning is adjusted. */
        @media (max-width: 767.98px) {
          .service-page .service_item_01 .ibMeta {
            display: flex;
            align-items: center;
            justify-content: center;
            margin: -25px auto 12px !important;
            position: relative;
            left: auto !important;
            right: auto !important;
            float: none !important;
            transform: none !important;
            z-index: 2;
          }
        }

        /* Exact approved mobile CTA layout, scoped only to Drone & DGPS Survey CTA. */
        @media (max-width: 767.98px) {
          .service-page .drone-dgps-cta-layout .cta-wrap {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            gap: 8px !important;
            width: 100%;
          }

          .service-page .drone-dgps-cta-layout .cta-content {
            width: 54% !important;
            max-width: 54% !important;
            flex: 0 0 54% !important;
            min-width: 0;
            text-align: left !important;
          }

          .service-page .drone-dgps-cta-layout .cta-content h4,
          .service-page .drone-dgps-cta-layout .cta-content h2,
          .service-page .drone-dgps-cta-layout .cta-content h3 {
            text-align: left !important;
            overflow-wrap: normal;
          }

          .service-page .drone-dgps-cta-layout .cta-content h4 {
            font-size: 12px !important;
            line-height: 1.25 !important;
          }

          .service-page .drone-dgps-cta-layout .cta-content h2 {
            font-size: 21px !important;
            line-height: 1.12 !important;
          }

          .service-page .drone-dgps-cta-layout .cta-content h3 {
            font-size: 18px !important;
            line-height: 1.15 !important;
          }

          .service-page .drone-dgps-cta-layout .cta-content p {
            max-width: 100% !important;
            margin: 10px 0 12px !important;
            font-size: 12px;
            line-height: 1.55;
          }

          .service-page .drone-dgps-cta-layout .cta-content .berpo_btn {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            margin-top: 8px !important;
            padding: 7px 11px !important;
            font-size: 10px !important;
            line-height: 1.2 !important;
            white-space: normal;
          }

          .service-page .drone-dgps-cta-layout .cta-images {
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

          .service-page .drone-dgps-cta-layout .cta-images img {
            position: absolute !important;
            display: block !important;
            max-width: none !important;
            height: auto !important;
            margin: 0 !important;
            object-fit: contain !important;
          }

          .service-page .drone-dgps-cta-layout .cta-images img:first-child {
            width: 100% !important;
            top: 0 !important;
            right: 0 !important;
            z-index: 1;
          }

          .service-page .drone-dgps-cta-layout .cta-images img:last-child {
            width: 92% !important;
            right: 0 !important;
            bottom: 0 !important;
            z-index: 2;
            border-radius: 10px !important;
          }
        }

        @media (max-width: 380px) {
          .service-page .drone-dgps-cta-layout .cta-content h4 {
            font-size: 11px !important;
          }
          .service-page .drone-dgps-cta-layout .cta-content h2 {
            font-size: 18px !important;
          }
          .service-page .drone-dgps-cta-layout .cta-content h3 {
            font-size: 16px !important;
          }
          .service-page .drone-dgps-cta-layout .cta-images {
            height: 125px !important;
          }
          .service-page .drone-dgps-cta-layout .cta-content .berpo_btn {
            padding: 6px 9px !important;
            font-size: 9px !important;
          }
        }

      `}),(0,v.jsx)(`section`,{className:`hero-section`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsxs)(`h1`,{className:`hero-title mt-5`,children:[`Drone & `,(0,v.jsx)(`span`,{children:`DGPS`}),` Survey`]}),(0,v.jsx)(`p`,{className:`hero-description`,children:`Ultra-precise aerial & ground survey solutions — from UAV lidar to centimeter-level DGPS, delivering actionable geospatial data for engineering, mining, and land management.`}),(0,v.jsxs)(`div`,{style:{display:`flex`,gap:`16px`,justifyContent:`center`,flexWrap:`wrap`},children:[(0,v.jsxs)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,children:[`Request Drone Survey Quote `,(0,v.jsx)(`i`,{className:`fas fa-arrow-right`,style:{marginLeft:`8px`}})]}),(0,v.jsx)(`a`,{href:`#features`,className:`berpo_btn-outline`,children:`Explore Services`})]})]})})}),(0,v.jsx)(`section`,{id:`features`,className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Drone Survey Services`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Survey-grade Accuracy, `,(0,v.jsx)(`span`,{children:`Aerial`}),` Efficiency`]}),(0,v.jsx)(`p`,{style:{color:`#5a5a72`,maxWidth:`700px`,margin:`0 auto`},children:`Combine the power of unmanned aerial systems with differential GPS to capture terrain models, stockpile volumes, cadastral boundaries, and infrastructure as-builts. Our drone + DGPS workflows reduce field time by 70% while achieving 1–3 cm absolute accuracy.`})]}),(0,v.jsx)(`div`,{className:`service-grid`,children:y.map(e=>(0,v.jsxs)(`div`,{className:`service_item_01`,children:[(0,v.jsx)(`div`,{className:`siThumb`,children:(0,v.jsx)(`img`,{src:e.image,alt:e.title})}),(0,v.jsxs)(`div`,{className:`sitem_con`,children:[(0,v.jsx)(`div`,{className:`ibMeta`,children:(0,v.jsx)(`i`,{className:`fas ${e.icon}`})}),(0,v.jsx)(`h3`,{children:e.title}),(0,v.jsx)(`p`,{children:e.description})]})]},e.id))}),(0,v.jsx)(`div`,{className:`text-center mt-5`,children:(0,v.jsxs)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,children:[`Discuss Your Project `,(0,v.jsx)(`i`,{className:`fas fa-arrow-right`,style:{marginLeft:`8px`}})]})})]})}),(0,v.jsx)(`section`,{className:`section-padding bg-light`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`achievement-wrap`,children:[(0,v.jsxs)(`div`,{className:`achievement-content`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Our Impact`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Drone Survey `,(0,v.jsx)(`span`,{children:`Excellence`})]}),(0,v.jsx)(`p`,{style:{color:`#4a4a62`,marginBottom:`16px`},children:`With advanced drone and DGPS capabilities, we deliver precision survey data for infrastructure, mining, and land management projects of any scale.`}),(0,v.jsxs)(`ul`,{className:`listItem`,children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` RTK/PPK drone surveys`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` LiDAR & photogrammetry`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Volume & cut-fill analysis`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Cadastral boundary surveys`]})]}),(0,v.jsx)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,children:`Get a Survey Quote`})]}),(0,v.jsxs)(`div`,{className:`achievement-image`,children:[(0,v.jsx)(`img`,{src:a,alt:`Achievement`}),(0,v.jsxs)(`div`,{className:`client-badge`,children:[(0,v.jsxs)(`h2`,{children:[`200`,(0,v.jsx)(`sup`,{children:`+`})]}),(0,v.jsx)(`h5`,{children:`Survey Projects`})]})]})]})})}),(0,v.jsx)(`section`,{className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Solutions`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Our `,(0,v.jsx)(`span`,{children:`Survey`}),` Approaches`]})]}),(0,v.jsxs)(`div`,{className:`beproTab`,children:[(0,v.jsx)(`button`,{className:`nav-link ${n===`rtk`?`active`:``}`,onClick:()=>c(`rtk`),children:`RTK/PPK`}),(0,v.jsx)(`button`,{className:`nav-link ${n===`lidar`?`active`:``}`,onClick:()=>c(`lidar`),children:`LiDAR`}),(0,v.jsx)(`button`,{className:`nav-link ${n===`volume`?`active`:``}`,onClick:()=>c(`volume`),children:`Volume Analysis`})]}),(0,v.jsxs)(`div`,{className:`tab-content`,children:[(0,v.jsx)(`div`,{className:`tab-pane ${n===`rtk`?`active`:``}`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`RTK/PPK `,(0,v.jsx)(`span`,{children:`Drone Surveys`})]}),(0,v.jsx)(`p`,{children:`Real-time kinematic and post-processed kinematic drones eliminate ground control points. Achieve 2 cm horizontal & 3 cm vertical accuracy for large-scale mapping projects.`}),(0,v.jsx)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Request RTK Survey`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:o,alt:`RTK Survey`})})]})}),(0,v.jsx)(`div`,{className:`tab-pane ${n===`lidar`?`active`:``}`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`Drone `,(0,v.jsx)(`span`,{children:`LiDAR`})]}),(0,v.jsx)(`p`,{children:`High-density point clouds, 3D mesh models, and orthomosaics. Penetrate vegetation with drone LiDAR for topographic surveys under canopy and complex terrain mapping.`}),(0,v.jsx)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Request LiDAR Survey`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:o,alt:`LiDAR`})})]})}),(0,v.jsx)(`div`,{className:`tab-pane ${n===`volume`?`active`:``}`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`Volume `,(0,v.jsx)(`span`,{children:`Analysis`})]}),(0,v.jsx)(`p`,{children:`Stockpile volumetrics, mine pit surveys, and construction earthwork calculations delivered as interactive 3D reports and GIS-ready surfaces for accurate planning.`}),(0,v.jsx)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Request Volume Analysis`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:o,alt:`Volume Analysis`})})]})})]})]})}),(0,v.jsx)(`section`,{className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Insights`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Latest `,(0,v.jsx)(`span`,{children:`Survey`}),` Articles`]})]}),(0,v.jsx)(`div`,{className:`blog-grid`,children:b.map(e=>(0,v.jsxs)(`div`,{className:`blogItem01`,children:[(0,v.jsx)(`div`,{className:`blogThumb`,children:(0,v.jsx)(`img`,{src:e.img,alt:e.title})}),(0,v.jsxs)(`div`,{className:`blogContent`,children:[(0,v.jsxs)(`span`,{className:`bmeta`,children:[(0,v.jsx)(`i`,{className:`fas fa-calendar-alt`}),` `,e.date]}),(0,v.jsx)(`h3`,{children:e.title})]})]},e.id))})]})}),(0,v.jsx)(`section`,{className:`section-padding bg-dark drone-dgps-cta-layout`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`cta-wrap`,children:[(0,v.jsxs)(`div`,{className:`cta-content`,children:[(0,v.jsxs)(`h4`,{children:[`We're `,(0,v.jsx)(`span`,{className:`highlight`,children:`Creative`})]}),(0,v.jsx)(`h2`,{children:`Drone Survey`}),(0,v.jsxs)(`h3`,{children:[(0,v.jsx)(`span`,{className:`highlight`,children:`Solutions`}),` Agency`]}),(0,v.jsx)(`p`,{style:{color:`#b0b0c8`,margin:`16px 0 24px`,maxWidth:`90%`},children:`Ready to transform your survey projects with cutting-edge drone technology?`}),(0,v.jsx)(`button`,{onClick:()=>p(!0),className:`berpo_btn`,children:`Start Your Survey`})]}),(0,v.jsxs)(`div`,{className:`cta-images`,children:[(0,v.jsx)(`img`,{src:r,alt:`CTA`}),(0,v.jsx)(`img`,{src:i,alt:`CTA`})]})]})})}),f&&(0,v.jsx)(`div`,{className:`modal-overlay`,onClick:()=>p(!1),children:(0,v.jsxs)(`div`,{className:`modal-content`,onClick:e=>e.stopPropagation(),children:[(0,v.jsx)(`button`,{className:`modal-close`,onClick:()=>p(!1),children:`×`}),(0,v.jsxs)(`div`,{className:`text-center mb-4`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Drone Survey Inquiry`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Request a `,(0,v.jsx)(`span`,{children:`Survey Quote`})]}),(0,v.jsx)(`p`,{style:{color:`#5a5a72`},children:`Tell us about your area, required accuracy, and deliverables.`})]}),g&&(0,v.jsx)(`div`,{className:`feedback-message ${g.includes(`✅`)?`success`:`error`}`,children:g}),(0,v.jsxs)(`form`,{onSubmit:e=>{e.preventDefault();let{name:t,email:n}=m;if(!t||!n){_(`❌ Please provide name and email.`);return}if(!n.includes(`@`)){_(`❌ Valid email required.`);return}_(`✅ Thanks ${t}! A survey specialist will reply to ${n} within 24h with portfolio examples and a custom proposal.`),h({name:``,email:``,message:``}),setTimeout(()=>{p(!1),_(``)},2800)},children:[(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`name`,children:`Full Name *`}),(0,v.jsx)(`input`,{type:`text`,id:`name`,value:m.name,onChange:x,placeholder:`John Doe`,required:!0})]}),(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`email`,children:`Email Address *`}),(0,v.jsx)(`input`,{type:`email`,id:`email`,value:m.email,onChange:x,placeholder:`john@example.com`,required:!0})]}),(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`message`,children:`Project Details`}),(0,v.jsx)(`textarea`,{id:`message`,value:m.message,onChange:x,placeholder:`Tell us about your survey requirements, area size, and accuracy needs...`})]}),(0,v.jsxs)(`button`,{type:`submit`,className:`berpo_btn`,style:{width:`100%`},children:[`Submit Inquiry `,(0,v.jsx)(`i`,{className:`fas fa-paper-plane`,style:{marginLeft:`8px`}})]})]})]})})]})};export{x as default};