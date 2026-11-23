import{D as e,O as t,b as n,w as r}from"./index-CVjoDcyy.js";import{n as i,t as a}from"./4-B86hCahA.js";import{t as o}from"./1-44gnp8TW.js";import"./about-DjVdph96.js";var s=t(e(),1),c=`/assets/blog1-BOKgNWPp.WEBP`,l=`/assets/blog2-F-mA5bz-.WEBP`,u=`/assets/blog3-5a5A3oeX.WEBP`,d=`/assets/bg-CpH3wpZW.WEBP`,f=`/assets/1-CpdhnZ08.jpg`,p=`/assets/2-0-zKrHED.jpg`,m=`/assets/3-CXwU9Bui.png`,h=`/assets/4-BVea3rfk.jpg`,g=`/assets/5-K-Mi1vd2.jpg`,_=`/assets/6-DkUl2Qa4.WEBP`,v=n(),y=[{id:1,icon:`fa-cubes`,title:`Point Cloud Acquisition`,description:`High-density point clouds from drone, aerial or terrestrial LiDAR systems with sub-centimetre accuracy.`,image:f},{id:2,icon:`fa-layer-group`,title:`DEM / DTM Generation`,description:`High-resolution Digital Elevation and Terrain Models for topographic mapping, flood modelling and design.`,image:p},{id:3,icon:`fa-tree`,title:`Vegetation & Canopy Analysis`,description:`Forest structure analysis, biomass estimation and canopy height models for environmental monitoring.`,image:m},{id:4,icon:`fa-building`,title:`3D Building & Infrastructure`,description:`Detailed 3D building models, infrastructure extraction and city-scale digital twins.`,image:h},{id:5,icon:`fa-chart-line`,title:`Change Detection & Monitoring`,description:`Multi-temporal LiDAR analysis for terrain change detection, erosion monitoring and deformation tracking.`,image:g},{id:6,icon:`fa-water`,title:`Bathymetric & Hydrographic LiDAR`,description:`Near-shore bathymetric surveys and hydrographic mapping using green-wavelength LiDAR systems.`,image:_}],b=[{id:1,title:`AI Powers Large-Scale 3D Mapping for Germany’s Digital Twin`,date:`October 21, 2026`,img:c},{id:2,title:`High-Resolution LiDAR Mapping Supports Caribbean Climate Resilience`,date:`October 23, 2026`,img:l},{id:3,title:`Bhubaneswar Plans Advanced LiDAR Survey for New City Development`,date:`July 5, 2026`,img:u}],x=()=>{let[e,t]=(0,s.useState)(`acquisition`),[n,c]=(0,s.useState)(!1),[l,u]=(0,s.useState)({name:``,email:``,message:``}),[f,p]=(0,s.useState)(``),m=e=>u({...l,[e.target.id]:e.target.value});return(0,v.jsxs)(`div`,{className:`service-page`,children:[(0,v.jsx)(`style`,{children:`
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
        .hero-section::before{content:'';position:absolute;inset:0;background:url(${d}) center/cover;z-index:0}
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
        .service_item_01:hover{transform:translateY(-6px);box-shadow:0 12px 40px rgba(187,11,11,.10);border-color:#bb0b0b30}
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
        .service_item_01 .ibMeta{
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
        .service_item_01:hover .ibMeta{background:#bb0b0b;color:#fff}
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
        .bg-dark{
           background: #0D364F !important;
           color:#fff
           }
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
        /* ===== LiDAR MOBILE SERVICE ICON ALIGNMENT ===== */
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

        /* ===== LiDAR CTA: MATCH APPROVED MOBILE GIS / WEBGIS LAYOUT ===== */
        @media (max-width: 767.98px) {
          .service-page .lidar-3d-cta-layout .cta-wrap {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            gap: 8px !important;
            width: 100%;
            text-align: left !important;
          }
          .service-page .lidar-3d-cta-layout .cta-content {
            width: 54% !important;
            max-width: 54% !important;
            flex: 0 0 54% !important;
            min-width: 0;
            text-align: left !important;
          }
          .service-page .lidar-3d-cta-layout .cta-content h4,
          .service-page .lidar-3d-cta-layout .cta-content h2,
          .service-page .lidar-3d-cta-layout .cta-content h3 {
            text-align: left !important;
            overflow-wrap: normal;
          }
          .service-page .lidar-3d-cta-layout .cta-content h4 {
            font-size: 12px !important;
            line-height: 1.25 !important;
          }
          .service-page .lidar-3d-cta-layout .cta-content h2 {
            font-size: 21px !important;
            line-height: 1.12 !important;
          }
          .service-page .lidar-3d-cta-layout .cta-content h3 {
            font-size: 18px !important;
            line-height: 1.15 !important;
          }
          .service-page .lidar-3d-cta-layout .cta-content p {
            max-width: 100% !important;
            margin: 10px 0 12px !important;
            font-size: 12px !important;
            line-height: 1.55 !important;
            text-align: left !important;
          }
          .service-page .lidar-3d-cta-layout .cta-content .berpo_btn {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            margin-top: 8px !important;
            padding: 7px 11px !important;
            font-size: 10px !important;
            line-height: 1.2 !important;
            white-space: normal;
          }
          .service-page .lidar-3d-cta-layout .cta-images {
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
          .service-page .lidar-3d-cta-layout .cta-images img {
            position: absolute !important;
            display: block !important;
            max-width: none !important;
            height: auto !important;
            margin: 0 !important;
            object-fit: contain !important;
          }
          .service-page .lidar-3d-cta-layout .cta-images img:first-child {
            width: 100% !important;
            top: 0 !important;
            right: 0 !important;
            z-index: 1;
          }
          .service-page .lidar-3d-cta-layout .cta-images img:last-child {
            width: 92% !important;
            right: 0 !important;
            bottom: 0 !important;
            z-index: 2;
            border-radius: 10px !important;
          }
        }
        @media (max-width: 380px) {
          .service-page .lidar-3d-cta-layout .cta-content h4 { font-size: 11px !important; }
          .service-page .lidar-3d-cta-layout .cta-content h2 { font-size: 18px !important; }
          .service-page .lidar-3d-cta-layout .cta-content h3 { font-size: 16px !important; }
          .service-page .lidar-3d-cta-layout .cta-images { height: 125px !important; }
          .service-page .lidar-3d-cta-layout .cta-content .berpo_btn {
            padding: 6px 9px !important;
            font-size: 9px !important;
          }
        }

      `}),(0,v.jsx)(`section`,{className:`hero-section`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsxs)(`h1`,{className:`hero-title mt-5`,children:[`LiDAR & `,(0,v.jsx)(`span`,{children:`3D Mapping`})]}),(0,v.jsx)(`p`,{className:`hero-description`,children:`Precision 3D terrain models, point clouds and spatial datasets for infrastructure assessment and detailed planning — even beneath vegetation.`}),(0,v.jsxs)(`div`,{style:{display:`flex`,gap:`16px`,justifyContent:`center`,flexWrap:`wrap`},children:[(0,v.jsxs)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,children:[`Request LiDAR Quote `,(0,v.jsx)(`i`,{className:`fas fa-arrow-right`,style:{marginLeft:`8px`}})]}),(0,v.jsx)(`a`,{href:`#features`,className:`berpo_btn-outline`,children:`Explore Services`})]})]})})}),(0,v.jsx)(`section`,{id:`features`,className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`LiDAR & 3D Mapping Services`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Precision Point Cloud `,(0,v.jsx)(`span`,{children:`Intelligence`})]}),(0,v.jsx)(`p`,{style:{color:`#5a5a72`,maxWidth:`700px`,margin:`0 auto`},children:`LiDAR measures the ground and everything on it with exceptional detail, even beneath vegetation. We turn that data into accurate terrain models and 3D datasets.`})]}),(0,v.jsx)(`div`,{className:`service-grid`,children:y.map(e=>(0,v.jsxs)(`div`,{className:`service_item_01`,children:[(0,v.jsx)(`div`,{className:`siThumb`,children:(0,v.jsx)(`img`,{src:e.image,alt:e.title})}),(0,v.jsxs)(`div`,{className:`sitem_con`,children:[(0,v.jsx)(`div`,{className:`ibMeta`,children:(0,v.jsx)(`i`,{className:`fas ${e.icon}`})}),(0,v.jsx)(`h3`,{children:(0,v.jsx)(r,{to:e.link,children:e.title})}),(0,v.jsx)(`p`,{children:e.description})]})]},e.id))}),(0,v.jsx)(`div`,{className:`text-center mt-5`,children:(0,v.jsxs)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,children:[`Discuss Your Project `,(0,v.jsx)(`i`,{className:`fas fa-arrow-right`,style:{marginLeft:`8px`}})]})})]})}),(0,v.jsx)(`section`,{className:`section-padding bg-light`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`achievement-wrap`,children:[(0,v.jsxs)(`div`,{className:`achievement-content`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Our Impact`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`LiDAR & 3D `,(0,v.jsx)(`span`,{children:`Excellence`})]}),(0,v.jsx)(`p`,{style:{color:`#4a4a62`,marginBottom:`16px`},children:`Delivering high-precision LiDAR and 3D mapping solutions for topographic mapping, forestry, urban planning and infrastructure.`}),(0,v.jsxs)(`ul`,{className:`listItem`,children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Classified point clouds`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` High-accuracy DTM / DSM`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` 3D building & structure models`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check-circle`}),` Corridor mapping for roads, rail & power lines`]})]}),(0,v.jsx)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,children:`Get a LiDAR Quote`})]}),(0,v.jsxs)(`div`,{className:`achievement-image`,children:[(0,v.jsx)(`img`,{src:o,alt:`Achievement`}),(0,v.jsxs)(`div`,{className:`client-badge`,children:[(0,v.jsxs)(`h2`,{children:[`90`,(0,v.jsx)(`sup`,{children:`+`})]}),(0,v.jsx)(`h5`,{children:`LiDAR Projects`})]})]})]})})}),(0,v.jsx)(`section`,{className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Solutions`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Our `,(0,v.jsx)(`span`,{children:`LiDAR`}),` Capabilities`]})]}),(0,v.jsxs)(`div`,{className:`beproTab`,children:[(0,v.jsx)(`button`,{className:`nav-link ${e===`acquisition`?`active`:``}`,onClick:()=>t(`acquisition`),children:`Point Cloud`}),(0,v.jsx)(`button`,{className:`nav-link ${e===`dem`?`active`:``}`,onClick:()=>t(`dem`),children:`DEM / DTM`}),(0,v.jsx)(`button`,{className:`nav-link ${e===`vegetation`?`active`:``}`,onClick:()=>t(`vegetation`),children:`Vegetation`})]}),(0,v.jsxs)(`div`,{className:`tab-content`,children:[e===`acquisition`&&(0,v.jsx)(`div`,{className:`tab-pane active`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`Point Cloud `,(0,v.jsx)(`span`,{children:`Acquisition`})]}),(0,v.jsx)(`p`,{children:`High-density point clouds from drone, aerial or terrestrial LiDAR systems with sub-centimetre accuracy.`}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-cube`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`What We Deliver`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Classified point clouds (ground, vegetation, buildings)`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`High-density raw and processed point cloud files (LAS / LAZ)`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Intensity and return-number data`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Data ready for DEM / DTM and 3D modelling`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-map-marker-alt`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Where It Helps`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Infrastructure and corridor design`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Flood and drainage studies`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Smart city 3D models`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Utility and asset inspection`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-star`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Key Benefits`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Very detailed, accurate elevation data`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Reduced need for repeat site visits`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Better flood and drainage modelling`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Integrates with GIS and CAD tools`})]})]})]}),(0,v.jsx)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Request Point Cloud`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:`/assets/logo-D8rRDZVI.png`,alt:`Point Cloud`})})]})}),e===`dem`&&(0,v.jsx)(`div`,{className:`tab-pane active`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`DEM / DTM `,(0,v.jsx)(`span`,{children:`Generation`})]}),(0,v.jsx)(`p`,{children:`High-resolution Digital Elevation and Terrain Models for topographic mapping, flood modelling and engineering design.`}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-cube`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`What We Deliver`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Bare-earth Digital Terrain Models (DTM)`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Digital Surface Models (DSM)`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Contour maps and spot heights`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Terrain inputs for hydrological modelling`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-map-marker-alt`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Where It Helps`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Topographic mapping`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Flood and drainage modelling`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Engineering and site design`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Corridor and alignment planning`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-star`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Key Benefits`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Accurate, high-resolution terrain`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Ready for hydrological modelling`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Fewer ground control points`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Compatible with GIS, CAD and BIM`})]})]})]}),(0,v.jsx)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Request DEM / DTM`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:`/assets/logo-D8rRDZVI.png`,alt:`DEM`})})]})}),e===`vegetation`&&(0,v.jsx)(`div`,{className:`tab-pane active`,children:(0,v.jsxs)(`div`,{className:`tab-content-inner`,children:[(0,v.jsxs)(`div`,{className:`text-col`,children:[(0,v.jsxs)(`h2`,{className:`secTitle`,style:{fontSize:`28px`},children:[`Vegetation `,(0,v.jsx)(`span`,{children:`Analysis`})]}),(0,v.jsx)(`p`,{children:`Forest structure, biomass estimation and canopy height models for environmental and forestry management.`}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-cube`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`What We Deliver`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Canopy Height Models (CHM)`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Vegetation classification and density maps`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Biomass and carbon stock estimation`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Forest structure and gap analysis`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-map-marker-alt`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Where It Helps`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Forestry and plantation management`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Environmental and watershed monitoring`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Carbon credit reporting`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Urban tree inventory`})]})]})]}),(0,v.jsxs)(`div`,{className:`tab-info-block`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`i`,{className:`fas fa-star`,style:{color:`#bb0b0b`,marginRight:`8px`}}),`Key Benefits`]}),(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Accurate canopy and vegetation metrics`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Consistent coverage across large areas`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Repeatable for long-term monitoring`})]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`i`,{className:`fas fa-check`}),(0,v.jsx)(`span`,{children:`Usable directly in environmental reports`})]})]})]}),(0,v.jsx)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,style:{marginTop:`16px`},children:`Request Vegetation Analysis`})]}),(0,v.jsx)(`div`,{className:`img-col`,children:(0,v.jsx)(`img`,{src:`/assets/logo-D8rRDZVI.png`,alt:`Vegetation`})})]})})]})]})}),(0,v.jsx)(`section`,{className:`section-padding`,children:(0,v.jsxs)(`div`,{className:`container`,children:[(0,v.jsxs)(`div`,{className:`text-center`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`Insights`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Latest `,(0,v.jsx)(`span`,{children:`LiDAR`}),` Articles`]})]}),(0,v.jsx)(`div`,{className:`blog-grid`,children:b.map(e=>(0,v.jsxs)(`div`,{className:`blogItem01`,children:[(0,v.jsx)(`div`,{className:`blogThumb`,children:(0,v.jsx)(`img`,{src:e.img,alt:e.title})}),(0,v.jsxs)(`div`,{className:`blogContent`,children:[(0,v.jsxs)(`span`,{className:`bmeta`,children:[(0,v.jsx)(`i`,{className:`fas fa-calendar-alt`}),` `,e.date]}),(0,v.jsx)(`h3`,{children:e.title})]})]},e.id))})]})}),(0,v.jsx)(`section`,{className:`section-padding bg-dark lidar-3d-cta-layout`,children:(0,v.jsx)(`div`,{className:`container`,children:(0,v.jsxs)(`div`,{className:`cta-wrap`,children:[(0,v.jsxs)(`div`,{className:`cta-content`,children:[(0,v.jsxs)(`h4`,{children:[`We're `,(0,v.jsx)(`span`,{className:`highlight`,children:`Creative`})]}),(0,v.jsx)(`h2`,{children:`LiDAR & 3D Mapping`}),(0,v.jsxs)(`h3`,{children:[(0,v.jsx)(`span`,{className:`highlight`,children:`Point Cloud`}),` Agency`]}),(0,v.jsx)(`p`,{style:{color:`#b0b0c8`,margin:`16px 0 24px`,maxWidth:`90%`},children:`Ready to transform your projects with precision LiDAR point cloud intelligence?`}),(0,v.jsx)(`button`,{onClick:()=>c(!0),className:`berpo_btn`,children:`Start Your LiDAR Project`})]}),(0,v.jsxs)(`div`,{className:`cta-images`,children:[(0,v.jsx)(`img`,{src:i,alt:`CTA`}),(0,v.jsx)(`img`,{src:a,alt:`CTA`})]})]})})}),n&&(0,v.jsx)(`div`,{className:`modal-overlay`,onClick:()=>c(!1),children:(0,v.jsxs)(`div`,{className:`modal-content`,onClick:e=>e.stopPropagation(),children:[(0,v.jsx)(`button`,{className:`modal-close`,onClick:()=>c(!1),children:`×`}),(0,v.jsxs)(`div`,{className:`text-center mb-4`,children:[(0,v.jsx)(`div`,{className:`subTitle`,children:`LiDAR Inquiry`}),(0,v.jsxs)(`h2`,{className:`secTitle`,children:[`Request a `,(0,v.jsx)(`span`,{children:`LiDAR Quote`})]}),(0,v.jsx)(`p`,{style:{color:`#5a5a72`},children:`Tell us about your area, required accuracy, and deliverables.`})]}),f&&(0,v.jsx)(`div`,{className:`feedback-message ${f.includes(`✅`)?`success`:`error`}`,children:f}),(0,v.jsxs)(`form`,{onSubmit:e=>{e.preventDefault();let{name:t,email:n}=l;if(!t||!n)return p(`❌ Please provide name and email.`);if(!n.includes(`@`))return p(`❌ Valid email required.`);p(`✅ Thanks ${t}! A LiDAR specialist will contact ${n} within 24h.`),u({name:``,email:``,message:``}),setTimeout(()=>{c(!1),p(``)},2800)},children:[(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`name`,children:`Full Name *`}),(0,v.jsx)(`input`,{type:`text`,id:`name`,value:l.name,onChange:m,placeholder:`John Doe`,required:!0})]}),(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`email`,children:`Email Address *`}),(0,v.jsx)(`input`,{type:`email`,id:`email`,value:l.email,onChange:m,placeholder:`john@example.com`,required:!0})]}),(0,v.jsxs)(`div`,{className:`form-group`,children:[(0,v.jsx)(`label`,{htmlFor:`message`,children:`Project Details`}),(0,v.jsx)(`textarea`,{id:`message`,value:l.message,onChange:m,placeholder:`Tell us about your area, required accuracy, and deliverables...`})]}),(0,v.jsxs)(`button`,{type:`submit`,className:`berpo_btn`,style:{width:`100%`},children:[`Submit Inquiry `,(0,v.jsx)(`i`,{className:`fas fa-paper-plane`,style:{marginLeft:`8px`}})]})]})]})})]})};export{x as default};