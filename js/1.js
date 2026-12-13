var DB=null,MOTOR={tipo:"memoria",nome:"memória (temporário)"},IDB=null,estado={tela:"painel",mesRef:new Date,diaSel:null,busca:"",filtroStatus:"todos",filtroFin:"todos"},SALVANDO=null;
function novoId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function esc(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
function money(e){var o=(Number(e)||0)/100;return"R$ "+o.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}
function moneyCurto(e){var o=(Number(e)||0)/100;return Math.abs(o)>=1e3?"R$ "+(o/1e3).toLocaleString("pt-BR",{maximumFractionDigits:1})+" mil":"R$ "+o.toLocaleString("pt-BR",{maximumFractionDigits:0})}
function paraCentavos(e){if("number"==typeof e)return Math.round(100*e);var o=String(e==null?"":e).trim().replace(/[Rr]\$|\s/g,"");if(!o)return 0;o.indexOf(",")>-1?o=o.replace(/\./g,"").replace(",","."):(o.match(/\./g)||[]).length>1&&(o=o.replace(/\./g,""));var t=parseFloat(o);return isNaN(t)?0:Math.round(100*t)}
function iso(e){return e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")}
function hojeISO(){return iso(new Date)}
function dDe(e){var o=String(e||"").split("-");return new Date(Number(o[0]),Number(o[1])-1,Number(o[2]||1))}
function fmtData(e,o){if(!e)return"—";var t=dDe(e);return o?String(t.getDate()).padStart(2,"0")+"/"+String(t.getMonth()+1).padStart(2,"0"):String(t.getDate()).padStart(2,"0")+"/"+String(t.getMonth()+1).padStart(2,"0")+"/"+t.getFullYear()}
function fmtDataLonga(e){if(!e)return"—";var o=dDe(e),t=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],a=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];return t[o.getDay()]+", "+o.getDate()+" de "+a[o.getMonth()]}
function diasAte(e){if(!e)return 9999;var o=new Date;return o.setHours(0,0,0,0),Math.round((dDe(e)-o)/864e5)}
function quando(e){var o=diasAte(e);return 0===o?"hoje":1===o?"amanhã":-1===o?"ontem":o>1?"em "+o+" dias":"há "+Math.abs(o)+" dias"}
function dinheiroParaInput(e){return(Number(e||0)/100).toFixed(2).replace(".",",")}
function telLimpo(e){return String(e||"").replace(/\D/g,"")}
function telBonito(e){var o=telLimpo(e);return o.length>=12?"("+o.slice(0,2)+") "+o.slice(2,7)+"-"+o.slice(7):o.length>=11?"("+o.slice(0,2)+") "+o.slice(2,7)+"-"+o.slice(7):o.length>=10?"("+o.slice(0,2)+") "+o.slice(2,6)+"-"+o.slice(6):o}
