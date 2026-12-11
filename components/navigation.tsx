"use client";

import { useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "../config/clinic";

export function Wordmark() {
  return <a className="wordmark" href="#home" aria-label="IVORA Dental Studio home"><span>IVORA</span><small>DENTAL STUDIO</small></a>;
}

export function Navigation() {
  const drawer = useRef<HTMLDialogElement>(null);
  function navigate(event: React.MouseEvent<HTMLAnchorElement>) {
    const target = document.querySelector<HTMLElement>(event.currentTarget.hash);
    drawer.current?.close();
    target?.focus({ preventScroll: true });
  }
  return <header className="site-header">
    <a className="skip" href="#main">Skip to content</a>
    <div className="shell nav-inner">
      <Wordmark />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <a className="button nav-book" href="#booking">Book Appointment <ArrowUpRight size={15} aria-hidden /></a>
      <button className="icon-button menu-toggle" aria-label="Open menu" aria-controls="mobile-menu" onClick={() => drawer.current?.showModal()}><Menu aria-hidden /></button>
    </div>
    <dialog id="mobile-menu" className="drawer" ref={drawer} aria-label="Mobile navigation" onClick={event => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
      <div className="drawer-inner">
        <div className="drawer-top"><span className="eyebrow">IVORA Dental Studio</span><button autoFocus className="icon-button" aria-label="Close menu" onClick={() => drawer.current?.close()}><X aria-hidden /></button></div>
        <nav aria-label="Mobile navigation">
          {navigation.map(([label, href]) => <a key={href} href={href} onClick={navigate}>{label}<ArrowUpRight size={20} aria-hidden /></a>)}
        </nav>
        <a className="button" href="#booking" onClick={navigate}>Book Appointment <ArrowUpRight size={16} aria-hidden /></a>
      </div>
    </dialog>
  </header>;
}
