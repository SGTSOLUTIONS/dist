import{D as e,O as t,b as n,w as r}from"./index-CVjoDcyy.js";import{n as i,t as a}from"./4-B86hCahA.js";import{t as o}from"./1-44gnp8TW.js";import"./about-DjVdph96.js";var s=t(e(),1),c=`/assets/blog1-BjP1nS00.WEBP`,l=`/assets/blog2-B63tVL40.WEBP`,u=`/assets/blog3-Bctn0S4Z.WEBP`,d=`/assets/bg-BJenwsJ9.WEBP`,f=`/assets/1-CndihbgT.WEBP`,p=`/assets/2-BbleHI8u.WEBP`,m=`/assets/3-DPakeT9a.png`,h=`/assets/4-DoP7zBcj.png`,g=`/assets/5-685IpVYD.WEBP`,_=`/assets/6-Ca81folZ.WEBP`,v=n(),y=[{id:1,icon:`fa-robot`,title:`Automated Feature Detection`,description:`Detect buildings, roads, water bodies, trees and more from imagery automatically.`,image:f},{id:2,icon:`fa-exchange-alt`,title:`Automated Change Detection`,description:`Monitor illegal construction, encroachment and land-use change at scale.`,image:p},{id:3,icon:`fa-exclamation-triangle`,title:`Anomaly Detection`,description:`Spot anomalies in spatial and administrative data for revenue and compliance.`,image:m},{id:4,icon:`fa-chart-line`,title:`Predictive Modelling`,description:`Predictive modelling and scenario analysis for flood, land-use and demand forecasting.`,image:h},{id:5,icon:`fa-brain`,title:`Custom AI Models`,description:`Custom AI models trained on your own data and workflows.`,image:g},{id:6,icon:`fa-shield-alt`,title:`Compliance Monitoring`,description:`Smart governance and compliance monitoring powered by AI.`,image:_}],b=[{id:1,title:`Google Advances AI-Powered Geospatial Reasoning`,date:`October 14, 2026`,img:c},{id:2,title:`Esri Introduces Geospatial Foundation Models for Smarter GIS`,date:`July 12, 2026`,img:l},{id:3,title:`NASA and IBM Geospatial AI Model Demonstrated in Orbit`,date:`May 7, 2026`,img:u}],x=()=>{let[e,t]=(0,s.useState)(`detection`),[n,c]=(0,s.useState)(!1),[l,u]=(0,s.useState)({name:``,email:``,message:``}),[f,p]=(0,s.useState)(``),m=e=>u({...l,[e.target.id]:e.target.value});return(0,v.jsxs)(`div`,{className:`service-page`,children:[(0,v.jsx)(`style`,{children:`
        .service-page *{margin:0;padding:0;box-sizing:border-box}
        .service-page{font-family:'Poppins','Roboto',sans-serif;background:#fff;color:#1a1a2e;line-height:1.7;overflow-x:hidden}
        .service-page a{text-decoration:none;transition:all .3s ease}
        .service-page img{max-width:100%;height:auto;display:block}
        .service-page .container{width:100%;max-width:1200px;margin:0 auto;padding:0 20px}
        .subTitle{font-size:17px;letter-spacing:2.5px;text-transform:uppercase;color:#bb0b0b;font-weight:600;margin-bottom:6px}
        .secTitle{font-size:38px;font-weight:700;line-height:1.2;color:#0a1922;margin-bottom:12px}
        .secTitle span{color:#bb0b0b}
        .berpo_btn{display:inline-block;background:#bb0b0b;color:#fff;font-weight:600;padding:1px 38px;border-radius:50px;font-size:15px;border:none;cursor:pointer;transition:all .3s ease;text-align:center}
        .berpo_btn:hover{background:#9e0909;transform:translateY(-2px);box-shadow:0 8px 25px rgba(187,11,11,.25)}
        .berpo_btn-outline{display:inline-block;background:transparent;color:#bb0b0b;font-weight:600;padding:12px 36px;border-radius:50px;font-size:15px;border:2px solid #bb0b0b;cursor:pointer;transition:all .3s ease}
        .berpo_btn-outline:hover{background:#bb0b0b;color:#fff;transform:translateY(-2px)}
        .hero-section{position:relative;padding:120px 0 80px;background:linear-gradient(135deg,#f1f1f1 0%,#1a2a3a 100%);overflow:hidden}
        .hero-section::before{
           content:'';
           position:absolute;
           inset:0;
           background:url(${d}) center/cover;
           opacity:0.90;
           z-index:0
        }
        .hero-section .container{position:relative;z-index:1}
        .hero-title{font-size:48px;font-weight:700;color:#fff;line-height:1.2;margin-bottom:16px}
        .hero-title span{color:#bb0b0b}
        .hero-description{font-size:18px;color:#b0b0c8;max-width:700px;margin:0 auto 30px;line-height:1.8}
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

        .service_item_01:hover{
           transform:translateY(-6px);
           box-shadow:0 12px 40px rgba(187,11,11,.10);
           border-color:#bb0b0b30
        }
        .service_item_01 .siThumb {
           position: relative;
           overflow: hidden;
           height: 200px; /* Image height */
        }

        .service_item_01 .siThumb img {
           width: 100%;
           height: 100%;
           object-fit: cover;
        }
        .service_item_01 .siThumb img{width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
        .service_item_01:hover .siThumb img{transform:scale(1.05)}
        .service_item_01 .sitem_con {
           padding: 35px 20px 28px;
           text-align: center;
           display: flex;
           flex-direction: column;
           align-items: center;
           justify-content: flex-start;
           width: 100%;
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
        .service_item_01:hover .ibMeta{
           background:#bb0b0b;
           color:#fff
        }
        .service_item_01 h3 {
           width: 100%;
           text-align: center;
           font-size: 20px;
           font-weight: 600;
           margin-bottom: 10px;
        }
        .service_item_01 h3 a{color:#0a1922}
        .service_item_01 h3 a:hover{color:#bb0b0b}
        .service_item_01 p {
           width: 100%;
           text-align: center;
           color: #5a5a72;
           font-size: 15px;
           margin: 0 auto;
        }
        .section-padding{padding:70px 0}
        .bg-light{background:#f8f9fc}
        .service-page .section-padding.bg-dark{background:#0D364F !important;color:#fff}
        .text-center{text-align:center}
        .mt-5{margin-top:40px}
        .mb-4{margin-bottom:30px}
        .achievement-wrap{display:flex;align-items:center;gap:50px}
        .achievement-content{flex:1}
        .achievement-image{flex:1;position:relative}
        .achievement-image img{border-radius:20px}
        .client-badge{position:absolute;bottom:20px;right:20px;background:#fff;padding:20px 28px;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.08);text-align:center}
        .client-badge h2{font-size:42px;font-weight:800;color:#bb0b0b}
        .client-badge h5{font-size:14px;color:#5a5a72;font-weight:500}
        .listItem{list-style:none;margin:20px 0 28px}
        .listItem li{padding:10px 0;font-size:16.5px;color:#4a4a62}
        .listItem li i{color:#bb0b0b;margin-right:12px}
        .beproTab{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin-bottom:30px;border-bottom:2px solid #eee;padding-bottom:4px}
        .beproTab .nav-link{padding:10px 28px;background:transparent;border:none;font-weight:600;color:#5a5a72;border-radius:30px;font-size:15px;cursor:pointer;transition:.3s}
        .beproTab .nav-link.active{background:#bb0b0b;color:#fff}
        .beproTab .nav-link:hover:not(.active){background:#f0f0f5}
        .tab-pane{display:none;animation:fadeUp .4s ease}
        .tab-pane.active{display:block}
        @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
        .tab-content-inner{display:flex;align-items:flex-start;gap:40px}
        .tab-content-inner .text-col{flex:1.2}
        .tab-content-inner .img-col{flex:1}
        .tab-content-inner .img-col img{border-radius:16px;width:100%}
        .tab-info-block{margin:18px 0}
        .tab-info-block h4{font-size:16px;font-weight:600;color:#0a1922;margin-bottom:10px}
        .tab-info-block ul{list-style:none}
        .tab-info-block ul li{font-size:15px;color:#4a4a62;padding:6px 0;display:flex;align-items:flex-start}
        .tab-info-block ul li i{color:#bb0b0b;margin-right:10px;margin-top:6px;font-size:13px}
        .blog-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:30px}
        .blogItem01{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,.04);transition:.3s}
        .blogItem01:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,.06)}
        .blogThumb img{width:100%;aspect-ratio:16/10;object-fit:cover}
        .blogContent{padding:20px 22px 24px}
        .blogContent .bmeta{font-size:13px;color:#7a7a92;display:inline-block;margin-bottom:8px}
        .blogContent .bmeta i{margin-right:6px}
        .blogContent h3{font-size:18px;font-weight:600;line-height:1.4;margin-bottom:12px}
        .blogContent h3 a{color:#0a1922}
        .blogContent h3 a:hover{color:#bb0b0b}
        .cta-wrap{display:flex;align-items:center;gap:50px}
        .cta-content{flex:1}
        .cta-content h2{font-size:48px;font-weight:700;line-height:1.1}
        .cta-content h3{font-size:36px;font-weight:700}
        .cta-content h4{font-size:22px;font-weight:400;margin-bottom:10px}
        .cta-content .highlight{color:#bb0b0b}
        .cta-images{flex:1;display:flex;flex-direction:column;gap:20px}
        .cta-images img{border-radius:16px;width:100%}
        .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px}
        .modal-content{background:#fff;border-radius:20px;max-width:600px;width:100%;padding:40px;position:relative;max-height:90vh;overflow-y:auto}
        .modal-close{position:absolute;top:16px;right:20px;background:none;border:none;font-size:28px;cursor:pointer;color:#7a7a92;transition:.3s}
        .modal-close:hover{color:#bb0b0b;transform:rotate(90deg)}
        .modal-content .subTitle{font-size:14px}
        .modal-content .secTitle{font-size:28px}
        .form-group{margin-bottom:20px}
        .form-group label{display:block;font-weight:600;margin-bottom:6px;color:#0a1922}
        .form-group input,.form-group textarea{width:100%;padding:12px 16px;border:2px solid #e0e0e8;border-radius:10px;font-size:15px;transition:.3s;font-family:inherit}
        .form-group input:focus,.form-group textarea:focus{outline:none;border-color:#bb0b0b;box-shadow:0 0 0 4px rgba(187,11,11,.1)}
        .form-group textarea{resize:vertical;min-height:100px}
        .feedback-message{padding:12px 16px;border-radius:10px;margin-bottom:16px;font-weight:500}
        .feedback-message.success{background:#d4edda;color:#155724}
        .feedback-message.error{background:#f8d7da;color:#721c24}
        @media (max-width:1024px){
          .service-grid{grid-template-columns:repeat(2,1fr)}
          .blog-grid{grid-template-columns:repeat(2,1fr)}
          .achievement-wrap,.cta-wrap,.tab-content-inner{flex-direction:column}
          .secTitle{font-size:32px}
          .hero-title{font-size:36px}
          .service_item_01 .siThumb{height:180px}
        }
        @media (max-width:768px){
          .container{padding:0 16px}
          .section-padding{padding:50px 0}
          .secTitle{font-size:26px}
          .subTitle{font-size:11px;letter-spacing:1.8px}
          .hero-title{font-size:28px}
          .hero-description{font-size:16px}
          .hero-section{padding:80px 0 60px}
          .service-grid{grid-template-columns:1fr 1fr;gap:16px}
          .service_item_01 .siThumb{height:150px}
          .service_item_01 .sitem_con{padding:16px 14px 20px}
          .service_item_01 h3{font-size:16px}
          .service_item_01 p{font-size:13px}
          .service_item_01 .ibMeta{width:50px;height:50px;font-size:20px;margin:-30px auto 12px}
          .blog-grid{grid-template-columns:1fr}
          .beproTab .nav-link{padding:8px 18px;font-size:13px}
          .client-badge{position:relative;bottom:auto;right:auto;margin-top:-20px;padding:16px 20px}
          .client-badge h2{font-size:32px}
          .cta-content h2{font-size:34px}
          .cta-content h3{font-size:26px}
          .cta-content h4{font-size:18px}
          .berpo_btn{padding:12px 28px;font-size:14px}
          .modal-content{padding:24px}
        }
        @media (max-width:480px){
          .service-grid{grid-template-columns:1fr;gap:16px}
          .service_item_01 .siThumb{height:200px}
          .secTitle{font-size:22px}
          .hero-title{font-size:24px}
          .beproTab .nav-link{padding:6px 14px;font-size:12px}
          .berpo_btn{padding:10px 22px;font-size:13px}
        }
        /* ===== AI GEOSPATIAL MOBILE SERVICE ICON ALIGNMENT ===== */
        @media (max-width: 767.98px) {
          .service-page .service_item_01 .sitem_con {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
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
          .service-page .service_item_01 h3,
          .service-page .service_item_01 p {
            width: 100% !important;
            text-align: center !important;
          }
        }

        /* ===== AI GEOSPATIAL CTA: SAME APPROVED MOBILE GIS / WEBGIS LAYOUT ===== */
        @media (max-width: 767.98px) {
          .service-page .ai-geospatial-cta-layout .cta-wrap {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            gap: 8px !important;
            width: 100%;
            text-align: left !important;
          }
          .service-page .ai-geospatial-cta-layout .cta-content {
            width: 54% !important;
            max-width: 54% !important;
            flex: 0 0 54% !important;
            min-width: 0;
            text-align: left !important;
          }
          .service-page .ai-geospatial-cta-layout .cta-content h4,
          .service-page .ai-geospatial-cta-layout .cta-content h2,
          .service-page .ai-geospatial-cta-layout .cta-content h3 {
            text-align: left !important;
            overflow-wrap: normal;
          }
          .service-page .ai-geospatial-cta-layout .cta-content h4 {
            font-size: 12px !important;
            line-height: 1.25 !important;
          }
          .service-page .ai-geospatial-cta-layout .cta-content h2 {
            font-size: 21px !important;
            line-height: 1.12 !important;
          }
          .service-page .ai-geospatial-cta-layout .cta-content h3 {
            font-size: 18px !important;
            line-height: 1.15 !important;
          }
          .service-page .ai-geospatial-cta-layout .cta-content p {
            max-width: 100% !important;
            margin: 10px 0 12px !important;
            font-size: 12px !important;
            line-height: 1.55 !important;
            text-align: left !important;
          }
          .service-page .ai-geospatial-cta-layout .cta-content .berpo_btn {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            margin-top: 8px !important;
            padding: 7px 11px !important;
            font-size: 10px !important;
            line-height: 1.2 !important;
            white-space: normal;
          }
          .service-page .ai-geospatial-cta-layout .cta-images {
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
          .service-page .ai-geospatial-cta-layout .cta-images img {
            position: absolute !important;
            display: block !important;
            max-width: none !important;
            height: auto !important;
            margin: 0 !important;
            object-fit: contain !important;
          }
          .service-page .ai-geospatial-cta-layout .cta-images img:first-child {
            width: 100% !important;
            top: 0 !important;
            right: 0 !important;
            z-index: 1;
          }
          .service-page .ai-geospatial-cta-layout .cta-images img:last-child {
            width: 92% !important;
            right: 0 !important;
            bottom: 0 !important;
            z-index: 2;
            border-radius: 10px !important;
          }
        }
        @media (max-width: 380px) {
          .service-page .ai-geospatial-cta-layout .cta-content h4 { font-size: 11px !important; }
          .service-page .ai-geospatial-cta-layout .cta-content h2 { font-size: 18px !important; }
          .service-page .ai-geospatial-cta-layout .cta-content h3 { font-size: 16px !important; }
          .service-page .ai-geospatial-cta-layout .cta-images { height: 125px !important; }
          .service-page .ai-geospatial-cta-layout .cta-content .berpo_btn {
            padding: 6px 9px !important;
            font-size: 9px !important;
          }
        }

      `}),(0,v.jsx)(`section`,{className:`hero-section`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsxs)(`h1`,{className:`hero-title mt-5`,children:[`AI-Powered `,(0,v.jsx)(`span`,{children:`Geospatial Intelligence`})]}),(0,v.jsx)(`p`,{className:`hero-description`,children:`Combine AI with GIS for automated feature detection, change monitoring, predictive analytics and faster spatial decisions.`}),(0,v.jsxs)(`div`,{style:{display:`flex`,gap:`16px`,justifyContent:`center`,flexWrap:`wrap`},children:[(0,v.jsxs)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,children:[`See AI in Action `,(0,v.jsx)(`i`,{className:`fas fa-arrow-right`,style:{marginLeft:`8px`}})]}),(0,v.jsx)(`a`,{href:`#features`,className:`berpo_btn-outline`,children:`Explore Services`})]})]})})}),(0,v.jsx)(`section`,{id:`features`,className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`AI-Powered Geospatial Services`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Let AI `,(0,v.jsx)(`span`,{children:`Read the Map`}),` for You`]}),(0,v.jsx)(`p`,{style:{color:`#5a5a72`,maxWidth:`700px`,margin:`0 auto`},children:`Manually reviewing imagery and maps is slow and easy to get wrong. By combining AI with GIS, we automate detection of features and changes at scale, and produce predictions that help you plan ahead.`})]}),(0,v.jsx)(`div`,{className:`service-grid`,children:y.map(e=>(0,v.jsxs)(`div`,{className:`service_item_01`,children:[(0,v.jsx)(`div`,{className:`siThumb`,children:(0,v.jsx)(`img`,{src:e.image,alt:e.title})}),(0,v.jsxs)(`div`,{className:`sitem_con`,children:[(0,v.jsx)(`div`,{className:`ibMeta`,children:(0,v.jsx)(`i`,{className:`fas ${e.icon}`})}),(0,v.jsx)(`h3`,{children:(0,v.jsx)(r,{to:e.link,children:e.title})}),(0,v.jsx)(`p`,{children:e.description})]})]},e.id))}),(0,v.jsx)(`div`,{className:`text-center mt-5`,children:(0,v.jsxs)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,children:[`Discuss Your Project `,(0,v.jsx)(`i`,{className:`fas fa-arrow-right`,style:{marginLeft:`8px`}})]})})]})}),(0,v.jsx)(`section`,{className:`section-padding bg-light`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`achievement-wrap`,children:[(0,v.jsxs)(`div`,{className:`achievement-content`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Our Impact`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`AI Geospatial `,(0,v.jsx)(`span`,{children:`Excellence`})]}),(0,v.jsx)(`p`,{style:{color:`#4a4a62`,marginBottom:`16px`},children:`Delivering automated detection and prediction to governments, cities and infrastructure teams.`}),(0,v.jsxs)(`ul`,{className:`listItem`,children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Automated feature detection at scale`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Illegal construction and encroachment monitoring`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Flood and land-use prediction`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Infrastructure and asset inventory`]})]}),(0,v.jsx)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,children:`See AI in Action`})]}),(0,v.jsxs)(`div`,{className:`achievement-image`,children:[(0,v.jsx)(`img`,{src:o,alt:`Achievement`}),(0,v.jsxs)(`div`,{className:`client-badge`,children:[(0,v.jsxs)(`h2`,{children:[`60`,(0,v.jsx)(`sup`,{children:`+`})]}),(0,v.jsx)(`h5`,{children:`AI Projects`})]})]})]})})}),(0,v.jsx)(`section`,{className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Solutions`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Our `,(0,v.jsx)(`span`,{children:`AI`}),` Capabilities`]})]}),(0,v.jsxs)(`div`,{className:`beproTab`,children:[(0,v.jsx)(`button`,{className:`nav-link ${e===`detection`?`active`:``}`,onClick:()=>t(`detection`),children:`Feature Detection`}),(0,v.jsx)(`button`,{className:`nav-link ${e===`prediction`?`active`:``}`,onClick:()=>t(`prediction`),children:`Prediction`}),(0,v.jsx)(`button`,{className:`nav-link ${e===`compliance`?`active`:``}`,onClick:()=>t(`compliance`),children:`Compliance`})]}),(0,v.jsxs)(`div`,{className:`tab-content`,children:[e===`detection`&&(0,v.jsx)(`div`,{className:`tab-pane active`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`Automated `,(0,v.jsx)(`span`,{children:`Feature Detection`})]}),(0,v.jsx)(`p`,{children:`Detect buildings, roads, water bodies and trees from imagery automatically using trained AI models.`}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-cube`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`What We Deliver`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Automated detection of buildings, roads, water bodies, trees`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Automated change detection and monitoring`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Anomaly detection in spatial data`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Custom AI models trained on your data`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-map-marker-alt`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Where It Helps`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Identifying unmapped or unassessed properties`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Monitoring illegal construction and encroachment`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Infrastructure and asset inventory`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Smart governance and compliance`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-star`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Key Benefits`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Work that took weeks done in days`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Consistent results across very large areas`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Insights human review might miss`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Predictions, not just historical maps`})]})]})]}),(0,v.jsx)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Request AI Demo`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:`/assets/logo-D8rRDZVI.png`,alt:`Detection`})})]})}),e===`prediction`&&(0,v.jsx)(`div`,{className:`tab-pane active`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`Predictive `,(0,v.jsx)(`span`,{children:`Modelling`})]}),(0,v.jsx)(`p`,{children:`Predict flood risk, land-use change and infrastructure demand using AI and spatial data.`}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-cube`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`What We Deliver`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Predictive modelling and scenario analysis`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Flood and land-use prediction`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Demographic and demand forecasting`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Custom scenario dashboards`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-map-marker-alt`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Where It Helps`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Flood risk and disaster preparedness`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Urban growth and expansion planning`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Infrastructure demand forecasting`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Climate resilience planning`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-star`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Key Benefits`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Forward-looking insight`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Anticipate risks before they occur`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Test scenarios quickly`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Support long-term planning`})]})]})]}),(0,v.jsx)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Discuss Prediction`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:`/assets/logo-D8rRDZVI.png`,alt:`Prediction`})})]})}),e===`compliance`&&(0,v.jsx)(`div`,{className:`tab-pane active`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`Compliance & `,(0,v.jsx)(`span`,{children:`Monitoring`})]}),(0,v.jsx)(`p`,{children:`Smart governance and compliance monitoring powered by AI-assisted spatial analysis.`}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-cube`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`What We Deliver`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Automated anomaly detection`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Illegal construction monitoring`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Revenue and compliance dashboards`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Role-based access and audit trail`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-map-marker-alt`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Where It Helps`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Municipal revenue management`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Encroachment enforcement`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Environmental compliance`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Departmental reporting`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-star`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Key Benefits`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Early warning of issues`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Consistent, auditable results`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Faster enforcement workflows`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Transparent governance`})]})]})]}),(0,v.jsx)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Request Compliance Demo`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:`/assets/logo-D8rRDZVI.png`,alt:`Compliance`})})]})})]})]})}),(0,v.jsx)(`section`,{className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Insights`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Latest `,(0,v.jsx)(`span`,{children:`AI`}),` Articles`]})]}),(0,v.jsx)(`div`,{className:`blog-grid`,children:b.map(e=>(0,v.jsxs)(`div`,{className:`blogItem01`,children:[(0,v.jsx)(`div`,{className:`blogThumb`,children:(0,v.jsx)(`img`,{src:e.img,alt:e.title})}),(0,v.jsxs)(`div`,{className:`blogContent`,children:[(0,v.jsxs)(`span`,{className:`bmeta`,children:[(0,v.jsx)(`i`,{className:`fas fa-calendar-alt`}),` `,e.date]}),(0,v.jsx)(`h3`,{children:e.title})]})]},e.id))})]})}),(0,v.jsx)(`section`,{className:`section-padding bg-dark ai-geospatial-cta-layout`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`cta-wrap`,children:[(0,v.jsxs)(`div`,{className:`cta-content`,children:[(0,v.jsxs)(`h4`,{children:[`We're `,(0,v.jsx)(`span`,{className:`highlight`,children:`Creative`})]}),(0,v.jsx)(`h2`,{children:`AI-Powered`}),(0,v.jsxs)(`h3`,{children:[(0,v.jsx)(`span`,{className:`highlight`,children:`Geospatial`}),` Agency`]}),(0,v.jsx)(`p`,{style:{color:`#b0b0c8`,margin:`16px 0 24px`,maxWidth:`90%`},children:`Ready to let AI read the map for you?`}),(0,v.jsx)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,children:`Request an AI Demo`})]}),(0,v.jsxs)(`div`,{className:`cta-images`,children:[(0,v.jsx)(`img`,{src:i,alt:`CTA`}),(0,v.jsx)(`img`,{src:a,alt:`CTA`})]})]})})}),n&&(0,v.jsx)(`div`,{className:`modal-overlay`,onClick:()=>c(!1),children:(0,v.jsxs)(`div`,{className:`modal-content`,onClick:e=>e.stopPropagation(),children:[(0,v.jsx)(`button`,{className:`modal-close`,onClick:()=>c(!1),children:`×`}),(0,v.jsxs)(`div`,{className:`text-center mb-4`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`AI Inquiry`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Request a `,(0,v.jsx)(`span`,{children:`Demo`})]}),(0,v.jsx)(`p`,{style:{color:`#5a5a72`},children:`Tell us about your data, use case, and deliverables.`})]}),f&&(0,v.jsx)(`div`,{className:`feedback-message ${f.includes(`✅`)?`success`:`error`}`,children:f}),(0,v.jsxs)(`form`,{onSubmit:e=>{e.preventDefault();let{name:t,email:n}=l;if(!t||!n)return p(`❌ Please provide name and email.`);if(!n.includes(`@`))return p(`❌ Valid email required.`);p(`✅ Thanks ${t}! An AI specialist will contact ${n} within 24h.`),u({name:``,email:``,message:``}),setTimeout(()=>{c(!1),p(``)},2800)},children:[(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`name`,children:`Full Name *`}),(0,v.jsx)(`input`,{type:`text`,id:`name`,value:l.name,onChange:m,placeholder:`John Doe`,required:!0})]}),(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`email`,children:`Email Address *`}),(0,v.jsx)(`input`,{type:`email`,id:`email`,value:l.email,onChange:m,placeholder:`john@example.com`,required:!0})]}),(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`message`,children:`Project Details`}),(0,v.jsx)(`textarea`,{id:`message`,value:l.message,onChange:m,placeholder:`Tell us about your use case...`})]}),(0,v.jsxs)(`button`,{type:`submit`,className:`berpo_btn`,style:{width:`100%`},children:[`Submit Inquiry `,(0,v.jsx)(`i`,{className:`fas fa-paper-plane`,style:{marginLeft:`8px`}})]})]})]})})]})};export{x as default};