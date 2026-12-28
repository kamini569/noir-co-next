export type CartItem={id:number;name:string;pricePaise:number;quantity:number};
export const CART_KEY='noir-co-cart-v1';
export function readCart():CartItem[]{if(typeof window==='undefined')return[];try{return JSON.parse(localStorage.getItem(CART_KEY)||'[]')}catch{return[]}}
export function writeCart(items:CartItem[]){localStorage.setItem(CART_KEY,JSON.stringify(items));window.dispatchEvent(new Event('noir-cart-updated'))}
export function money(paise:number){return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(paise/100)}
