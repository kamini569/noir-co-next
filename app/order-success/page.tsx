'use client';
import {useEffect,useState} from 'react';
import {ShopHeader} from '@/components/shop-header';
export default function OrderSuccess(){const [orderId,setOrderId]=useState('—');useEffect(()=>{setOrderId(new URLSearchParams(window.location.search).get('id')||'—')},[]);return <div className="site-shell"><ShopHeader/><main className="shop-main"><div className="eyebrow">Order received</div><h1>Thank you.</h1><p className="lead">Your online order has been saved. Noir &amp; Co will contact you to confirm the order, payment and delivery details.</p><div className="notice">Order reference: #{orderId}</div><a className="btn" href="/menu">BACK TO MENU</a></main></div>}
