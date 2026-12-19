(function(root){
'use strict';
function positive(...xs){if(xs.some(x=>!Number.isFinite(x)||x<=0))throw Error('Positive values required');}
function nonnegative(...xs){if(xs.some(x=>!Number.isFinite(x)||x<0))throw Error('Nonnegative values required');}
function qty(n){positive(n);if(!Number.isSafeInteger(n))throw Error('Whole quantity required');}
const dimensions={A0:[841,1189],A1:[594,841],A2:[420,594],A3:[297,420],A4:[210,297],A5:[148,210],A6:[105,148],A7:[74,105],A8:[52,74]};
const api={
pixels(w,h,unit,dpi){positive(w,h,dpi);const scale=({in:1,cm:2.54,mm:25.4})[unit];if(!scale)throw Error('Unknown unit');return{width:Math.ceil(w/scale*dpi),height:Math.ceil(h/scale*dpi)};},
paper(size){if(!dimensions[size])throw Error('Unknown paper size');return dimensions[size].slice();},
badges(n,low,mid,high){qty(n);nonnegative(low,mid,high);const rate=n>=100?high:n>=80?mid:low;return{rate,total:n*rate};},
cost(n,material,print,waste,setup,markup){qty(n);nonnegative(material,print,waste,setup,markup);const units=Math.ceil(n*(1+waste/100));const cost=units*(material+print)+setup;return{units,cost,suggested:cost*(1+markup/100)};},
quote(n,rate,discount,charges,tax){qty(n);nonnegative(rate,discount,charges,tax);if(discount>100)throw Error('Invalid discount');const subtotal=n*rate, off=subtotal*discount/100, taxable=subtotal-off+charges, vat=taxable*tax/100;return{subtotal,discount:off,tax:vat,total:taxable+vat};}
};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PrintTools=api;
})(typeof globalThis!=='undefined'?globalThis:this);
