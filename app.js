
const $ = id => document.getElementById(id);
const ids = [
  "name","role","brandLabel","slogan",
  "websiteText","websiteUrl","linkedinText","linkedinUrl",
  "locationText","locationUrl","phoneText","emailText","desktopSize"
];
const preview = $("signaturePreview");
const toast = $("toast");
const status = $("hostingStatus");

function esc(v=""){
  return String(v).replaceAll("&","&amp;").replaceAll("<","&lt;")
    .replaceAll(">","&gt;").replaceAll('"',"&quot;");
}
function abs(file){ return new URL(file, window.location.href).href; }
function tel(v){ return "tel:" + String(v).replace(/[^\d+]/g,""); }
function mail(v){ return "mailto:" + String(v).trim(); }
function cleanUrl(v,fallback="#"){
  try{const u=new URL(v);return ["http:","https:"].includes(u.protocol)?u.href:fallback}
  catch{return fallback}
}
function cfg(){
  return {
    name:$("name").value.trim()||"Joel Ciani",
    role:$("role").value.trim()||"Ufficio Amministrazione",
    brand:$("brandLabel").value.trim()||"DEM SUPERMERCATI",
    slogan:$("slogan").value.trim()||"Ogni giorno il meglio.",
    websiteText:$("websiteText").value.trim()||"www.dem.it",
    websiteUrl:cleanUrl($("websiteUrl").value.trim(),"https://www.dem.it/"),
    linkedinText:$("linkedinText").value.trim()||"/dem-supermercati",
    linkedinUrl:cleanUrl($("linkedinUrl").value.trim(),"https://www.linkedin.com/company/dem-supermercati/"),
    locationText:$("locationText").value.trim()||"Via Trento, 50 · 00198 Roma RM",
    locationUrl:cleanUrl($("locationUrl").value.trim(),"https://www.google.com/maps/search/?api=1&query=Via+Trento+50+00198+Roma+RM"),
    phoneText:$("phoneText").value.trim()||"06 1234567",
    emailText:$("emailText").value.trim()||"amministrazione@dem.it",
    size:parseInt($("desktopSize").value||"740",10)
  }
}

function contact(icon,text,href){
  const inner = `<img src="${abs(icon)}" width="34" height="34" alt="" style="display:block;width:34px;height:34px;border:0;margin:0 auto;">
  <div style="padding-top:6px;font-family:Aptos,'Segoe UI',Arial,sans-serif;font-size:9px;line-height:12px;color:#133d87;text-align:center;word-break:break-word;">${esc(text)}</div>`;
  return `<td valign="top" style="width:20%;padding:0 6px;border-left:1px solid #e2e5ea;">${href?`<a href="${esc(href)}" target="_blank" style="display:block;text-decoration:none;color:#133d87;">${inner}</a>`:inner}</td>`;
}

function build(animated=true){
  const c=cfg();
  const left=abs(animated?"brand-left-shine.gif":"brand-left-static.png");
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="${c.size}"
  style="width:100%;max-width:${c.size}px;border-collapse:separate;border-spacing:0;background:#ffffff;border:1px solid #e5e8ee;border-radius:24px;overflow:hidden;font-family:Aptos,'Segoe UI',Arial,sans-serif;">
    <tr>
      <td valign="middle" width="49%" style="width:49%;padding:0;background:#fff;">
        <img src="${left}" width="${Math.round(c.size*0.49)}" alt="DEM Supermercati" style="display:block;width:100%;height:auto;border:0;outline:none;text-decoration:none;">
      </td>
      <td valign="top" width="51%" style="width:51%;padding:${Math.round(c.size*0.022)}px ${Math.round(c.size*0.025)}px ${Math.round(c.size*0.018)}px ${Math.round(c.size*0.018)}px;background:#fff;">
        <div style="font-family:Aptos Display,Aptos,'Segoe UI',Arial,sans-serif;font-size:${Math.round(c.size*0.037)}px;line-height:${Math.round(c.size*0.039)}px;font-weight:700;letter-spacing:-.7px;color:#0b3f97;">${esc(c.name)}</div>
        <div style="padding-top:5px;font-family:Aptos,'Segoe UI',Arial,sans-serif;font-size:${Math.round(c.size*0.018)}px;line-height:${Math.round(c.size*0.022)}px;font-weight:500;color:#6975a4;">${esc(c.role)}</div>

        <div style="padding-top:${Math.round(c.size*0.012)}px;">
          <span style="display:inline-block;padding:7px 18px;border-radius:999px;background:linear-gradient(180deg,#0c4aa9,#082f80);font-family:Aptos,'Segoe UI',Arial,sans-serif;font-size:${Math.round(c.size*0.0125)}px;line-height:${Math.round(c.size*0.015)}px;font-weight:900;letter-spacing:.04em;color:#ffd313;">${esc(c.brand)}</span>
        </div>

        <div style="padding-top:${Math.round(c.size*0.013)}px;font-family:Georgia,'Times New Roman',serif;font-size:${Math.round(c.size*0.021)}px;line-height:${Math.round(c.size*0.024)}px;font-style:italic;color:#143d87;">${esc(c.slogan)}</div>
        <div style="height:2px;margin-top:${Math.round(c.size*0.009)}px;background:#efb500;font-size:1px;line-height:1px;">&nbsp;</div>

        <div style="padding-top:${Math.round(c.size*0.009)}px;font-family:Aptos,'Segoe UI',Arial,sans-serif;font-size:${Math.round(c.size*0.0105)}px;line-height:14px;color:#173c72;">
          <span>Qualità</span><span style="padding:0 10px;color:#efb500;">●</span><span>Freschezza</span><span style="padding:0 10px;color:#e31b23;">●</span><span>Convenienza</span>
        </div>

        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;border-collapse:collapse;margin-top:${Math.round(c.size*0.015)}px;">
          <tr>
            ${contact("icon-web.png",c.websiteText,c.websiteUrl)}
            ${contact("icon-linkedin.png",c.linkedinText,c.linkedinUrl)}
            ${contact("icon-pin.png",c.locationText,c.locationUrl)}
            ${contact("icon-phone.png",c.phoneText,tel(c.phoneText))}
            ${contact("icon-mail.png",c.emailText,mail(c.emailText))}
          </tr>
        </table>
      </td>
    </tr>
  </table>`;
}
function render(){preview.innerHTML=build(true);}
function show(msg,type="good"){toast.textContent=msg;toast.className="toast show "+type;clearTimeout(show.t);show.t=setTimeout(()=>toast.className="toast",2700);}
function selectPreview(){const r=document.createRange();r.selectNodeContents(preview);const s=window.getSelection();s.removeAllRanges();s.addRange(r);return s;}
async function copySig(animated=true){
  const html=build(animated);
  const c=cfg();
  const text=[c.name,c.role,c.brand,c.slogan,c.websiteText,c.linkedinText,c.locationText,c.phoneText,c.emailText].join("\n");
  try{
    if(navigator.clipboard&&window.ClipboardItem){
      await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([html],{type:"text/html"}),"text/plain":new Blob([text],{type:"text/plain"})})]);
      show(animated?"Firma personalizzata copiata ✓":"Fallback statico copiato ✓"); return;
    }
  }catch(e){console.warn(e);}
  try{preview.innerHTML=build(animated);const s=selectPreview();const ok=document.execCommand("copy");s.removeAllRanges();if(!ok)throw new Error();show("Firma copiata in modalità compatibile ✓");}
  catch(e){show("Copia automatica bloccata: usa Seleziona firma.","bad");}
}
function downloadHtml(){
  const doc=`<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:20px;background:#fff;">${build(true)}</body></html>`;
  const u=URL.createObjectURL(new Blob([doc],{type:"text/html;charset=utf-8"}));const a=document.createElement("a");a.href=u;a.download="firma-dem-personalizzata.html";document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(u);show("HTML scaricato ✓");
}
document.addEventListener("DOMContentLoaded",()=>{
  ids.forEach(id=>$(id).addEventListener("input",render));
  $("copyAnimated").onclick=()=>copySig(true);
  $("copyStatic").onclick=()=>copySig(false);
  $("selectSignature").onclick=()=>{selectPreview();show("Firma selezionata: ora Copia ✓");};
  $("downloadHtml").onclick=downloadHtml;
  if(location.protocol==="file:"){status.textContent="Pubblica su GitHub Pages prima della copia";status.classList.add("warn");}
  else{status.textContent="Hosting attivo · link pubblici pronti";status.classList.add("ok");}
  render();
});
