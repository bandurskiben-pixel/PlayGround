/* Cloudberry Café — hand-drawn SVG art (icons, shops, critters) */
(function () {
  'use strict';

  const coin = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#FFC54A"/><circle cx="12" cy="12" r="7.4" fill="#FFDD74" stroke="#EFAE31" stroke-width="1.5"/><path d="M12 7.2l1.35 2.75 3.05.44-2.2 2.15.52 3.03L12 14.14l-2.72 1.43.52-3.03-2.2-2.15 3.05-.44z" fill="#B7761C"/></svg>';
  const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.85 5.8 6.4.93-4.63 4.51 1.1 6.38L12 17.2l-5.72 3.02 1.1-6.38L2.75 9.33l6.4-.93z" fill="currentColor"/></svg>';
  const spark = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2.5c.6 4.6 2.4 6.5 7 7.1v.8c-4.6.6-6.4 2.5-7 7.1h-.9c-.6-4.6-2.4-6.5-7-7.1v-.8c4.6-.6 6.4-2.5 7-7.1z" fill="currentColor"/><path d="M19 14.5c.3 2 1.1 2.8 3 3.1v.4c-1.9.3-2.7 1.1-3 3.1h-.4c-.3-2-1.1-2.8-3-3.1v-.4c1.9-.3 2.7-1.1 3-3.1z" fill="currentColor" opacity=".75"/></svg>';
  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2S3.8 15.4 3.8 9.4A4.4 4.4 0 0 1 12 6.9a4.4 4.4 0 0 1 8.2 2.5c0 6-8.2 10.8-8.2 10.8z" fill="currentColor"/></svg>';
  const sun = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.6" fill="#FFC54A"/><g stroke="#F0A62B" stroke-width="2.2" stroke-linecap="round"><path d="M12 2.4v2.4M12 19.2v2.4M2.4 12h2.4M19.2 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7"/></g></svg>';
  const plus = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>';
  const lock = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10" width="15" height="10.5" rx="3.4" fill="currentColor"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="15.2" r="1.7" fill="#fffaf0"/></svg>';
  const check = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.3 4.3L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const arrowUp = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V6M6.5 11.5L12 6l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const arrowRight = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12h14M12.5 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const close = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>';
  const clock = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M12 7.6V12l3 2" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.2 14.6A8.2 8.2 0 0 1 9.4 4.8a8.5 8.5 0 1 0 9.8 9.8z" fill="currentColor"/><path d="M17.3 5.1l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z" fill="currentColor" opacity=".8"/></svg>';
  const crown = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 8.2l4.7 3.7L12 5l3.8 6.9 4.7-3.7-1.6 9.5H5.1z" fill="currentColor"/><circle cx="12" cy="3.7" r="1.5" fill="currentColor"/></svg>';
  const cup = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5h11v6.2a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="currentColor"/><path d="M16 10h1.4a2.6 2.6 0 0 1 0 5.2H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8 3.5c0 1.5 1.4 1.6 1.4 3M12 3.5c0 1.5 1.4 1.6 1.4 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity=".65"/><path d="M3.5 20h13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  const house = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5L12 4.6l8 6.9v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5z" fill="currentColor"/><path d="M9.5 21v-6h5v6" fill="#fffaf0" opacity=".75"/><path d="M12 9.6v3.2M10.4 11.2h3.2" stroke="#fffaf0" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const soundOn = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z" fill="currentColor"/><path d="M15 8.6a4.8 4.8 0 0 1 0 6.8M17.7 6a8.6 8.6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>';
  const soundOff = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z" fill="currentColor"/><path d="M15.5 9.5l4.8 5M20.3 9.5l-4.8 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  const help = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M9.4 9.4a2.7 2.7 0 1 1 4.2 2.2c-1 .7-1.6 1.3-1.6 2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.3" fill="currentColor"/></svg>';
  const trend = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16.5l5-5.2 3.5 3.2L20 6.6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 6.6h5v5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const gift = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="9.5" width="16" height="10.5" rx="2.6" fill="currentColor"/><rect x="3" y="6.5" width="18" height="4.2" rx="1.8" fill="currentColor" opacity=".75"/><path d="M12 6.5v13.5" stroke="#fffaf0" stroke-width="2"/><path d="M12 6.5C10 2.5 6 3 6.5 5.5c.4 1.7 3.5 1.3 5.5 1zM12 6.5c2-4 6-3.5 5.5-1-.4 1.7-3.5 1.3-5.5 1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const flag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M7 5h10.5l-2.2 3.8 2.2 3.7H7z" fill="currentColor"/></svg>';
  const key = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12.2 12H21M17.4 12v3.6M20.6 12v2.6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>';
  const hammer = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l7.4-7.4" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M11.2 5.7l7.1 7.1-2.5 2.5-2-2-4.6-4.6z" fill="currentColor"/></svg>';

  const brandMark = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="1" y="1" width="46" height="46" rx="15" fill="#2F6B55"/><circle cx="17.5" cy="27.5" r="8.2" fill="#FF8F7C"/><circle cx="30.5" cy="27.5" r="8.2" fill="#FF8572"/><circle cx="24" cy="19.5" r="8.4" fill="#FFA08D"/><circle cx="24" cy="31.5" r="9.2" fill="#FF7865"/><path d="M24 12.6c2.7-5.1 8.1-5.4 10.2-2.5-1.8 3.7-5.7 5.5-10.2 5.5z" fill="#C2E59D"/><path d="M23 13.5c-2.4-2.1-5.3-2-7.1-.5 1.4 2.4 4 3.4 7.1 2.8z" fill="#9ED48A"/><g fill="#FFD4C9" opacity=".88"><circle cx="17.5" cy="25.5" r="2"/><circle cx="24" cy="17.3" r="2.1"/><circle cx="28" cy="29.5" r="1.8"/><circle cx="21.5" cy="31.5" r="1.7"/></g><path d="M36.5 8.5c.3 2.1 1.2 3 3.3 3.3v.5c-2.1.3-3 1.2-3.3 3.3h-.5c-.3-2.1-1.2-3-3.3-3.3v-.5c2.1-.3 3-1.2 3.3-3.3z" fill="#FFE6A0"/></svg>';

  const icons = { coin, star, spark, heart, sun, plus, lock, check, arrowUp, arrowRight, close, clock, moon, crown, cup, house, soundOn, soundOff, help, trend, gift, flag, key, hammer };

  const questIcons = {
    serve: '<span class="q-ico">' + cup + '</span>',
    tips: '<span class="q-ico">' + spark + '</span>',
    upgrade: '<span class="q-ico">' + arrowUp + '</span>',
    earn: '<span class="q-ico">' + coin + '</span>',
    build: '<span class="q-ico">' + hammer + '</span>',
    unlock: '<span class="q-ico">' + key + '</span>'
  };

  const critterKinds = ['bear', 'bunny', 'cat', 'frog', 'panda', 'chick'];

  function critter(kind) {
    const wrap = (inner) => '<svg class="critter-svg" viewBox="0 0 48 48" aria-hidden="true">' + inner + '</svg>';
    switch (kind) {
      case 'bear':
        return wrap('<circle cx="12" cy="13" r="6.5" fill="#b57a52"/><circle cx="36" cy="13" r="6.5" fill="#b57a52"/><circle cx="12" cy="13" r="3.6" fill="#eac3a3"/><circle cx="36" cy="13" r="3.6" fill="#eac3a3"/><rect x="7" y="12" width="34" height="31" rx="15" fill="#c98f67"/><ellipse cx="24" cy="32" rx="11" ry="8.5" fill="#f4d6bb"/><circle cx="18.5" cy="25.5" r="2.2" fill="#3a2a22"/><circle cx="29.5" cy="25.5" r="2.2" fill="#3a2a22"/><ellipse cx="24" cy="29.5" rx="2.5" ry="1.8" fill="#3a2a22"/><path d="M21.5 32.5q2.5 2.4 5 0" stroke="#3a2a22" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="14.5" cy="31" r="3" fill="#f4a29d" opacity=".8"/><circle cx="33.5" cy="31" r="3" fill="#f4a29d" opacity=".8"/><circle cx="14" cy="42" r="4" fill="#a86d48"/><circle cx="34" cy="42" r="4" fill="#a86d48"/>');
      case 'bunny':
        return wrap('<ellipse cx="16" cy="10" rx="5" ry="11" transform="rotate(-8 16 10)" fill="#fff8ef" stroke="#e4d2c4" stroke-width="1.2"/><ellipse cx="32" cy="10" rx="5" ry="11" transform="rotate(8 32 10)" fill="#fff8ef" stroke="#e4d2c4" stroke-width="1.2"/><ellipse cx="16" cy="10.5" rx="2.3" ry="7" transform="rotate(-8 16 10.5)" fill="#ffc1ce"/><ellipse cx="32" cy="10.5" rx="2.3" ry="7" transform="rotate(8 32 10.5)" fill="#ffc1ce"/><ellipse cx="24" cy="29" rx="17" ry="16" fill="#fff8ef" stroke="#e4d2c4" stroke-width="1.4"/><circle cx="18" cy="26.5" r="2.1" fill="#3a2a22"/><circle cx="30" cy="26.5" r="2.1" fill="#3a2a22"/><ellipse cx="24" cy="30.5" rx="2.2" ry="1.6" fill="#f08b9b"/><path d="M21.5 33.5q2.5 2 5 0" stroke="#3a2a22" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="14.5" cy="31.5" r="3" fill="#ffb3bf" opacity=".75"/><circle cx="33.5" cy="31.5" r="3" fill="#ffb3bf" opacity=".75"/><circle cx="32.5" cy="13.5" r="4" fill="#ff9cae"/><circle cx="32.5" cy="13.5" r="1.5" fill="#fff2d8"/>');
      case 'cat':
        return wrap('<path d="M9 18L10.5 4.5 22 12.5z" fill="#f5ae6a"/><path d="M39 18L37.5 4.5 26 12.5z" fill="#f5ae6a"/><path d="M12 15L12.7 8l6.2 4.8z" fill="#ffc0b4"/><path d="M36 15L35.3 8l-6.2 4.8z" fill="#ffc0b4"/><rect x="7" y="12" width="34" height="31" rx="15" fill="#f7b36d"/><path d="M20 14v5M24 13.5v5.5M28 14v5" stroke="#d88b45" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="24" cy="32" rx="10.5" ry="7.5" fill="#fff1db"/><circle cx="18" cy="26" r="2.2" fill="#3a2a22"/><circle cx="30" cy="26" r="2.2" fill="#3a2a22"/><path d="M22.2 30h3.6L24 32z" fill="#e8838a"/><path d="M21.5 33.6q2.5 2.2 5 0" stroke="#3a2a22" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M9 29l6 1.5M9 33l6-0.5M39 29l-6 1.5M39 33l-6-0.5" stroke="#b5733c" stroke-width="1.4" stroke-linecap="round"/><circle cx="14.5" cy="32" r="2.7" fill="#f38d8d" opacity=".7"/><circle cx="33.5" cy="32" r="2.7" fill="#f38d8d" opacity=".7"/>');
      case 'frog':
        return wrap('<circle cx="14" cy="14" r="8" fill="#97d58b"/><circle cx="34" cy="14" r="8" fill="#97d58b"/><circle cx="14" cy="14" r="5.4" fill="#fffdf5"/><circle cx="34" cy="14" r="5.4" fill="#fffdf5"/><circle cx="15" cy="15" r="2.5" fill="#314a35"/><circle cx="33" cy="15" r="2.5" fill="#314a35"/><ellipse cx="24" cy="29" rx="18" ry="15.5" fill="#98d68c"/><ellipse cx="24" cy="35.5" rx="10" ry="6.5" fill="#e3f4cf"/><path d="M15 29q9 9 18 0" stroke="#3e6d47" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="10.5" cy="31" r="3" fill="#f7a3a3" opacity=".8"/><circle cx="37.5" cy="31" r="3" fill="#f7a3a3" opacity=".8"/><circle cx="11" cy="43" r="4" fill="#7fc177"/><circle cx="37" cy="43" r="4" fill="#7fc177"/>');
      case 'panda':
        return wrap('<circle cx="11.5" cy="13" r="7" fill="#3a3634"/><circle cx="36.5" cy="13" r="7" fill="#3a3634"/><rect x="7" y="12" width="34" height="31" rx="15.5" fill="#fffdf7" stroke="#e5dbcd" stroke-width="1.2"/><ellipse cx="17" cy="26" rx="5.2" ry="6.6" transform="rotate(18 17 26)" fill="#3a3634"/><ellipse cx="31" cy="26" rx="5.2" ry="6.6" transform="rotate(-18 31 26)" fill="#3a3634"/><circle cx="18" cy="26" r="1.9" fill="#fff"/><circle cx="30" cy="26" r="1.9" fill="#fff"/><ellipse cx="24" cy="30.5" rx="2.5" ry="1.8" fill="#3a3634"/><path d="M21.3 33.5q2.7 2.2 5.4 0" stroke="#3a3634" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="13" cy="32.5" r="2.8" fill="#ffb2b2" opacity=".75"/><circle cx="35" cy="32.5" r="2.8" fill="#ffb2b2" opacity=".75"/><ellipse cx="11" cy="42" rx="4.6" ry="3.8" fill="#3a3634"/><ellipse cx="37" cy="42" rx="4.6" ry="3.8" fill="#3a3634"/>');
      default:
        return wrap('<path d="M24 11c0-5 4-7 7-5M22 12c-2-4-6-5-8-2" stroke="#f0b43e" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="28" rx="16" ry="16.5" fill="#ffe27a"/><ellipse cx="17.5" cy="26" rx="7" ry="5.5" fill="#fff0ad" opacity=".6"/><circle cx="18" cy="25.5" r="2.2" fill="#3a2a22"/><circle cx="30" cy="25.5" r="2.2" fill="#3a2a22"/><path d="M21.5 30l2.5 2.6 2.5-2.6z" fill="#f2933a"/><circle cx="13.5" cy="31" r="3" fill="#ff9f9f" opacity=".75"/><circle cx="34.5" cy="31" r="3" fill="#ff9f9f" opacity=".75"/><ellipse cx="10.5" cy="32" rx="4" ry="6.5" transform="rotate(18 10.5 32)" fill="#ffd45c"/><ellipse cx="37.5" cy="32" rx="4" ry="6.5" transform="rotate(-18 37.5 32)" fill="#ffd45c"/>');
    }
  }

  function lemonade(u) {
    return `<svg viewBox="0 0 160 170" aria-hidden="true">
      <defs><clipPath id="lem-c-${u}"><path d="M30 72 C30 40 130 40 130 72 L138 95 L22 95 Z"/></clipPath></defs>
      <ellipse cx="80" cy="158" rx="58" ry="8" fill="#3a4a3c" opacity=".16"/>
      <circle cx="52" cy="146" r="13" fill="#503b2c"/><circle cx="52" cy="146" r="7" fill="#f8d574"/><circle cx="52" cy="146" r="2.6" fill="#503b2c"/>
      <circle cx="108" cy="146" r="13" fill="#503b2c"/><circle cx="108" cy="146" r="7" fill="#f8d574"/><circle cx="108" cy="146" r="2.6" fill="#503b2c"/>
      <rect x="38" y="80" width="5" height="50" rx="2.5" fill="#fff3d8"/><rect x="117" y="80" width="5" height="50" rx="2.5" fill="#fff3d8"/>
      <rect x="34" y="108" width="92" height="34" rx="11" fill="#49aa98"/><rect x="34" y="128" width="92" height="14" rx="8" fill="#3b9384"/>
      <rect x="43" y="114" width="74" height="19" rx="6" fill="#fff6e2"/>
      <text x="80" y="128.5" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="10.5" font-weight="600" fill="#2e7065" letter-spacing=".6">LEMONADE</text>
      <ellipse cx="47" cy="106" rx="9" ry="7" transform="rotate(-15 47 106)" fill="#ffd659"/><path d="M56 101q4-3 6-1" stroke="#6a9b62" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="115" cy="106" r="6.5" fill="#ffd659"/><path d="M119 100q3-3 5-1" stroke="#6a9b62" stroke-width="2" fill="none" stroke-linecap="round"/>
      <g clip-path="url(#lem-c-${u})"><rect x="18" y="38" width="126" height="64" fill="#fff8e9"/><path d="M36 38h16v64H36zM70 38h16v64H70zM104 38h16v64h-16z" fill="#ffcf52"/></g>
      <path d="M30 72 C30 40 130 40 130 72" fill="none" stroke="#fff3d8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="30" cy="95" r="8" fill="#ffcf52"/><circle cx="47" cy="95" r="8" fill="#fff8e9"/><circle cx="65.5" cy="95" r="8" fill="#ffcf52"/><circle cx="83" cy="95" r="8" fill="#fff8e9"/><circle cx="100.5" cy="95" r="8" fill="#ffcf52"/><circle cx="118" cy="95" r="8" fill="#fff8e9"/><circle cx="133" cy="95" r="6.5" fill="#ffcf52"/>
      <g transform="translate(80 40)">
        <ellipse cx="0" cy="-4" rx="25" ry="20" transform="rotate(-16)" fill="#ffd85c"/>
        <ellipse cx="-4" cy="-8" rx="18" ry="13" transform="rotate(-16)" fill="#ffe17c"/>
        <path d="M22-13q7-5 10-1-4 6-10 5z" fill="#ffd85c"/><path d="M-22 2q-7 4-9 0 3-5 9-5z" fill="#ffd85c"/>
        <path d="M-2-22q5-11 17-10-2 10-13 14z" fill="#6fb46e"/><path d="M-2-22q0-6-5-9" stroke="#578e58" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <ellipse cx="-8" cy="-10" rx="6" ry="3.2" transform="rotate(-28 -8 -10)" fill="#fff2b5" opacity=".8"/>
      </g>
      <g fill="#fff" opacity=".85"><path d="M142 46l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z"/><circle cx="19" cy="58" r="2.4"/></g>
    </svg>`;
  }

  function bakery(u) {
    return `<svg viewBox="0 0 160 170" aria-hidden="true">
      <defs><clipPath id="bak-r-${u}"><path d="M21 96 C24 42 136 42 139 96 Z"/></clipPath></defs>
      <ellipse cx="80" cy="158" rx="62" ry="8" fill="#3a4a3c" opacity=".16"/>
      <rect x="35" y="92" width="90" height="62" rx="11" fill="#fff1e3" stroke="#f5dcc9" stroke-width="2"/>
      <rect x="108" y="96" width="14" height="54" rx="6" fill="#f8ddca" opacity=".6"/>
      <path d="M21 96 C24 42 136 42 139 96 Z" fill="#ff9fb3"/>
      <g clip-path="url(#bak-r-${u})">
        <path d="M57 42C48 62 48 82 52 100h10C58 80 60 58 68 42Z" fill="#ffbdc9" opacity=".65"/>
        <path d="M100 44c8 18 10 38 6 56h8c4-20 0-42-6-56Z" fill="#f4869d" opacity=".4"/>
      </g>
      <circle cx="28" cy="95" r="8" fill="#fff4e6"/><circle cx="45" cy="97" r="8.5" fill="#ffb3c2"/><circle cx="62" cy="98" r="8.5" fill="#fff4e6"/><circle cx="80" cy="98.5" r="8.5" fill="#ffb3c2"/><circle cx="98" cy="98" r="8.5" fill="#fff4e6"/><circle cx="115" cy="97" r="8.5" fill="#ffb3c2"/><circle cx="132" cy="95" r="8" fill="#fff4e6"/>
      <g transform="translate(80 46)">
        <path d="M0 8C-9 0-22 3-20 17-18 29-7 36 0 42 7 36 18 29 20 17 22 3 9 0 0 8Z" fill="#fb6b80"/>
        <path d="M-4 12C-11 9-15 13-13 20" stroke="#ff9aaa" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
        <g fill="#ffe6b0"><circle cx="-9" cy="20" r="1.7"/><circle cx="2" cy="17" r="1.7"/><circle cx="10" cy="21" r="1.7"/><circle cx="-4" cy="29" r="1.7"/><circle cx="5" cy="31" r="1.7"/><circle cx="0" cy="23" r="1.5"/></g>
        <path d="M0 8C-5 0-15 0-18 4-11 9-5 9 0 8Z" fill="#76b977"/><path d="M0 8C5 0 15 0 18 4 11 9 5 9 0 8Z" fill="#8dcc85"/><path d="M0 8q1-9 5-12" stroke="#5f9b62" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      </g>
      <rect x="47" y="108" width="35" height="30" rx="9" fill="#ffe4ad" stroke="#e9b391" stroke-width="3"/>
      <path d="M51 124q8-8 13 0 5-8 13 0" stroke="#c98748" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M78 108v30M47 122h35" stroke="#f3caa2" stroke-width="2.2"/>
      <rect x="93" y="108" width="23" height="46" rx="10" fill="#f48b8f" stroke="#dd737b" stroke-width="2"/>
      <circle cx="100" cy="124" r="5" fill="#ffecc6" stroke="#d36f77" stroke-width="1.8"/><circle cx="110" cy="134" r="2" fill="#ffecc6"/>
      <rect x="31" y="150" width="98" height="8" rx="4" fill="#f1d6bf"/>
      <rect x="22" y="142" width="14" height="12" rx="4" fill="#fff6ea"/><rect x="124" y="142" width="14" height="12" rx="4" fill="#fff6ea"/>
      <circle cx="24" cy="138" r="5" fill="#ffbdc9"/><circle cx="136" cy="138" r="5" fill="#ffe18e"/>
      <path d="M43 106h43l4 8H39z" fill="#ff9fb3"/>
      <g fill="#fff4e6"><circle cx="47" cy="116" r="4.3"/><circle cx="55.5" cy="116" r="4.3"/><circle cx="64" cy="116" r="4.3"/><circle cx="72.5" cy="116" r="4.3"/><circle cx="81" cy="116" r="4.3"/></g>
      <g fill="#fff" opacity=".85"><path d="M142 62l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z"/><circle cx="15" cy="82" r="2.4"/></g>
    </svg>`;
  }

  function boba(u) {
    return `<svg viewBox="0 0 160 170" aria-hidden="true">
      <defs><linearGradient id="boba-cup-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff9ef"/><stop offset=".5" stop-color="#f0dcc3"/><stop offset="1" stop-color="#c8956f"/></linearGradient><clipPath id="boba-roof-${u}"><path d="M27 84 C30 50 130 50 133 84 Z"/></clipPath></defs>
      <ellipse cx="80" cy="158" rx="58" ry="8" fill="#3a4a3c" opacity=".16"/>
      <path d="M38 154V98Q38 78 80 78Q122 78 122 98v56Z" fill="#f3edff" stroke="#e3d8fb" stroke-width="2"/>
      <path d="M38 143Q80 152 122 143v5q0 6-6 6H44q-6 0-6-6Z" fill="#d7cbf6"/>
      <path d="M27 84C30 50 130 50 133 84Z" fill="#fff5e9"/>
      <g clip-path="url(#boba-roof-${u})"><rect x="24" y="48" width="112" height="40" fill="#fff5e9"/><path d="M44 48h12v40H44zM68 48h12v40H68zM92 48h12v40H92zM116 48h12v40h-12z" fill="#6d5bd4"/></g>
      <circle cx="32" cy="85" r="8" fill="#fff5e9"/><circle cx="49" cy="88" r="8" fill="#6d5bd4"/><circle cx="66" cy="90" r="8.2" fill="#fff5e9"/><circle cx="83" cy="90.5" r="8.2" fill="#6d5bd4"/><circle cx="100" cy="90" r="8.2" fill="#fff5e9"/><circle cx="117" cy="88" r="8" fill="#6d5bd4"/><circle cx="131" cy="85" r="7" fill="#fff5e9"/>
      <path d="M54 138V111Q54 95 80 95Q106 95 106 111v27Z" fill="#43358f"/>
      <path d="M58 134v-22Q58 99 80 99Q102 99 102 112v22Z" fill="#5a49bd"/>
      <rect x="62" y="124" width="36" height="3.5" rx="1.7" fill="#ffd36a" opacity=".85"/>
      <path d="M66 108h8l-1.5 13h-5z" fill="#ffe2b0"/><path d="M67 108h6l-1 5h-4z" fill="#d5a17b"/><circle cx="69" cy="118" r="1.6" fill="#4b3a36"/><circle cx="72" cy="118" r="1.6" fill="#4b3a36"/>
      <path d="M84 105h8l-1.5 13h-5z" fill="#ffd2dd"/><path d="M85 105h6l-1 5h-4z" fill="#f18fa6"/><circle cx="87" cy="115" r="1.6" fill="#4b3a36"/><circle cx="90" cy="115" r="1.6" fill="#4b3a36"/>
      <path d="M58 100q22 8 44 0" stroke="#ffe7a3" stroke-width="1.5" fill="none"/><g fill="#ffe18a"><circle cx="68" cy="103" r="2"/><circle cx="80" cy="104.5" r="2"/><circle cx="92" cy="103" r="2"/></g>
      <rect x="42" y="134" width="76" height="11" rx="5.5" fill="#ffd36a"/><rect x="42" y="141" width="76" height="4" rx="2" fill="#e5ad3f"/>
      <g transform="translate(0 -6)">
        <path d="M96 20L106 2" stroke="#ff8878" stroke-width="7" stroke-linecap="round"/><path d="M93 22L103 5" stroke="#ffd0c4" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M60 34Q80 26 100 34L94 76Q80 82 66 76Z" fill="#fff8ed" opacity=".97" stroke="#e7c8a8" stroke-width="2"/>
        <path d="M63.5 52Q80 58 96.5 52L94 74Q80 80 66 74Z" fill="url(#boba-cup-${u})" opacity=".95"/>
        <g fill="#4a3330"><circle cx="70" cy="70" r="3.6"/><circle cx="78" cy="73" r="3.8"/><circle cx="86" cy="72" r="3.8"/><circle cx="91" cy="67" r="3.2"/><circle cx="75" cy="66" r="3"/></g>
        <path d="M58 32Q80 23 102 32Q102 38 100 42L60 42Q58 38 58 32Z" fill="#fffdf8"/>
        <path d="M57 34Q80 26 103 34" stroke="#c7a3ef" stroke-width="4" fill="none" stroke-linecap="round"/>
        <ellipse cx="72" cy="48" rx="3" ry="9" fill="#fff" opacity=".45" transform="rotate(6 72 48)"/>
      </g>
      <g transform="translate(30 140)"><path d="M0 0q-10-10-12-18M0 0q4-13 2-22M0 0q11-8 14-14" stroke="#5a9d6e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-7 0h14l-2 10h-10z" fill="#ffd36a"/></g>
      <g fill="#fff" opacity=".85"><path d="M142 65l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z"/><circle cx="18" cy="74" r="2.4"/></g>
    </svg>`;
  }

  function sundae(u) {
    return `<svg viewBox="0 0 160 170" aria-hidden="true">
      <ellipse cx="80" cy="158" rx="60" ry="8" fill="#3a4a3c" opacity=".16"/>
      <rect x="34" y="94" width="92" height="60" rx="12" fill="#fff5de" stroke="#f5e3c8" stroke-width="2"/>
      <path d="M34 138v-10h92v10a12 12 0 0 1-12 16H46a12 12 0 0 1-12-16Z" fill="#9edcc9"/>
      <path d="M55 128v26M74 128v26M93 128v26M112 128v26" stroke="#fff5de" stroke-width="4" opacity=".55"/>
      <rect x="25" y="82" width="110" height="19" rx="9" fill="#ff9a82"/><rect x="31" y="86" width="98" height="5" rx="2.5" fill="#ffbea9" opacity=".8"/>
      <text x="80" y="97" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="9.5" font-weight="600" fill="#fff8ec" letter-spacing="1.2">SCOOPS</text>
      <rect x="46" y="108" width="37" height="30" rx="9" fill="#ffe8ae" stroke="#f1b79b" stroke-width="3"/>
      <path d="M59 128h14l-3 6h-8z" fill="#8bd3c2"/><circle cx="66" cy="124" r="5" fill="#ffb3c1"/><circle cx="64" cy="117" r="4.8" fill="#b9e8d8"/><path d="M66 112q3-4 6-3" stroke="#e05e6e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <rect x="92" y="108" width="24" height="46" rx="10" fill="#7ccab6" stroke="#5eb29f" stroke-width="2"/>
      <circle cx="100" cy="124" r="5" fill="#fff3cf" stroke="#58a593" stroke-width="1.8"/><circle cx="110" cy="134" r="2" fill="#fff3cf"/>
      <path d="M42 107h45l4 8H38z" fill="#ff9a82"/>
      <g fill="#fff5de"><circle cx="45" cy="117" r="4.4"/><circle cx="54" cy="117" r="4.4"/><circle cx="63" cy="117" r="4.4"/><circle cx="72" cy="117" r="4.4"/><circle cx="81" cy="117" r="4.4"/></g>
      <g transform="translate(80 0)">
        <path d="M-20 64H20L0 94Z" fill="#e0a566" stroke="#c98a4d" stroke-width="2"/>
        <path d="M-11 68L12 88M11 68L-12 88M-3 68L4 88M3 68L-4 88" stroke="#c08349" stroke-width="1.6" opacity=".75"/>
        <circle cx="-11" cy="56" r="16" fill="#ffb3c0"/><circle cx="11" cy="56" r="16" fill="#a7dfd0"/><circle cx="0" cy="38" r="17" fill="#ffe9b8"/>
        <path d="M-20 66q8 8 20 4 11 4 20-4" stroke="#ffb3c0" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M-26 56C-35 50-31 39-21 42" stroke="#ffb3c0" stroke-width="9" fill="none" stroke-linecap="round"/>
        <circle cx="0" cy="19" r="7" fill="#ef5e70"/><path d="M0 12q3-9 10-10" stroke="#6aa56f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <g fill="#fff3d0"><circle cx="-9" cy="35" r="2"/><circle cx="7" cy="43" r="1.8"/><circle cx="14" cy="58" r="2"/><circle cx="-16" cy="60" r="1.8"/></g>
      </g>
      <g fill="#fff" opacity=".85"><path d="M142 44l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z"/><circle cx="16" cy="68" r="2.4"/></g>
    </svg>`;
  }

  function brunch(u) {
    return `<svg viewBox="0 0 160 170" aria-hidden="true">
      <defs><pattern id="ging-${u}" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff7e3"/><rect width="6" height="6" fill="#f3a56d"/><rect x="6" y="6" width="6" height="6" fill="#f3a56d"/></pattern></defs>
      <ellipse cx="80" cy="158" rx="61" ry="8" fill="#3a4a3c" opacity=".16"/>
      <rect x="34" y="92" width="92" height="62" rx="11" fill="#ffe7a0" stroke="#f1d27f" stroke-width="2"/>
      <path d="M34 142v-4h92v4a11 11 0 0 1-11 12H45a11 11 0 0 1-11-12Z" fill="#d8b273" opacity=".78"/>
      <g stroke="#b98d55" stroke-width="1.8" opacity=".6"><path d="M47 142v10M61 142v10M75 142v10M89 142v10M103 142v10M117 142v10"/><path d="M36 147h88"/></g>
      <path d="M21 96C25 44 135 44 139 96Z" fill="#6f9f68"/>
      <path d="M33 92C38 54 122 54 127 92" fill="none" stroke="#8bb982" stroke-width="3" opacity=".7"/>
      <circle cx="27" cy="95" r="7.5" fill="#fff5df"/><circle cx="43" cy="98" r="8" fill="#88b67f"/><circle cx="60" cy="99.5" r="8.2" fill="#fff5df"/><circle cx="78" cy="100" r="8.2" fill="#88b67f"/><circle cx="96" cy="99.5" r="8.2" fill="#fff5df"/><circle cx="114" cy="98" r="8" fill="#88b67f"/><circle cx="132" cy="95" r="7.5" fill="#fff5df"/>
      <g transform="translate(80 52)">
        <path d="M-27 0C-30-10-18-15-10-13-2-22 13-19 14-11 26-12 32 0 24 8 21 17 5 18-2 13-12 19-27 13-27 0Z" fill="#fffaf0" stroke="#f2e3c8" stroke-width="2"/>
        <circle cx="0" cy="1" r="10.5" fill="#ffc247"/><ellipse cx="-3" cy="-2" rx="3.5" ry="2.2" fill="#ffe08c" opacity=".85"/>
      </g>
      <rect x="46" y="110" width="35" height="27" rx="8" fill="#fff5d9" stroke="#e5b66d" stroke-width="3"/>
      <path d="M46 123h35M63.5 110v27" stroke="#e5b66d" stroke-width="2"/>
      <rect x="43" y="136" width="41" height="8" rx="3.5" fill="#c9875a"/>
      <circle cx="50" cy="133" r="4.5" fill="#ff8d84"/><circle cx="58" cy="131" r="4" fill="#ffd05e"/><circle cx="66" cy="133" r="4.5" fill="#fff6e5"/><circle cx="74" cy="132" r="4" fill="#ff8d84"/><circle cx="80" cy="134" r="3.4" fill="#ffd05e"/>
      <rect x="92" y="108" width="24" height="46" rx="10" fill="#ef8a5a" stroke="#d67449" stroke-width="2"/>
      <circle cx="100" cy="124" r="5" fill="#fff0c8" stroke="#cc6c44" stroke-width="1.8"/><circle cx="110" cy="134" r="2" fill="#fff0c8"/>
      <path d="M89 104h30l5 9H84z" fill="url(#ging-${u})"/>
      <g fill="#fff7e3"><circle cx="91" cy="116" r="4"/><circle cx="100" cy="116" r="4"/><circle cx="109" cy="116" r="4"/><circle cx="118" cy="116" r="4"/></g>
      <g transform="translate(23 142)"><path d="M0 0h22l-3 12H3z" fill="#c9875a"/><path d="M3 0q2-9 8-8 6-5 10 8" fill="#e4ac6f"/></g>
      <g fill="#fff" opacity=".85"><path d="M142 64l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z"/><circle cx="16" cy="82" r="2.4"/></g>
    </svg>`;
  }

  function tea(u) {
    return `<svg viewBox="0 0 160 170" aria-hidden="true">
      <defs>
        <linearGradient id="tea-roof-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4252a6"/><stop offset="1" stop-color="#27326f"/></linearGradient>
        <radialGradient id="tea-glow-${u}" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="#fff3b8"/><stop offset=".6" stop-color="#ffd574"/><stop offset="1" stop-color="#f0a441"/></radialGradient>
      </defs>
      <ellipse cx="80" cy="158" rx="60" ry="8" fill="#3a4a3c" opacity=".18"/>
      <rect x="26" y="147" width="108" height="10" rx="5" fill="#e8d3ae"/><rect x="33" y="142" width="94" height="8" rx="4" fill="#f7e7c6"/>
      <rect x="45" y="92" width="70" height="52" rx="4" fill="#f8ecd3"/>
      <rect x="49" y="108" width="13" height="24" rx="5" fill="url(#tea-glow-${u})" stroke="#3c3a78" stroke-width="2.5"/>
      <rect x="98" y="108" width="13" height="24" rx="5" fill="url(#tea-glow-${u})" stroke="#3c3a78" stroke-width="2.5"/>
      <path d="M55.5 108v24M104.5 108v24M49 120h13M98 120h13" stroke="#3c3a78" stroke-width="1.8" opacity=".8"/>
      <rect x="45" y="92" width="6" height="52" fill="#3c3a78"/><rect x="65" y="92" width="4" height="52" fill="#3c3a78"/><rect x="91" y="92" width="4" height="52" fill="#3c3a78"/><rect x="109" y="92" width="6" height="52" fill="#3c3a78"/>
      <path d="M68 140V117Q68 102 80 102Q92 102 92 117v23Z" fill="url(#tea-glow-${u})" stroke="#3c3a78" stroke-width="3"/>
      <g transform="translate(80 123)" fill="#3c3a78"><ellipse cx="0" cy="2" rx="8" ry="5.8"/><path d="M7 1q6 0 5 4.5" stroke="#3c3a78" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-6-3q2-3 5-2" stroke="#3c3a78" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="0" cy="-5" r="1.9"/><path d="M-8 9h16" stroke="#3c3a78" stroke-width="1.8" stroke-linecap="round"/></g>
      <path d="M15 102C25 90 42 86 56 86h48c14 0 31 4 41 16-21-5-39-7-65-7s-44 2-65 7Z" fill="url(#tea-roof-${u})"/>
      <path d="M15 102C25 90 42 86 56 86h48c14 0 31 4 41 16" fill="none" stroke="#ffd574" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M18 101q-5 1-8-3M142 101q5 1 8-3" stroke="#ffd574" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <rect x="61" y="74" width="38" height="15" rx="3" fill="#3c3a78"/><rect x="73" y="77" width="14" height="9" rx="3" fill="url(#tea-glow-${u})"/>
      <path d="M37 80C48 66 62 61 74 61h12c12 0 26 5 37 19-15-4-28-6-43-6s-28 2-43 6Z" fill="url(#tea-roof-${u})"/>
      <path d="M37 80C48 66 62 61 74 61h12c12 0 26 5 37 19" fill="none" stroke="#ffd574" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M39 79q-4 1-7-2M121 79q4 1 7-2" stroke="#ffd574" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M80 61V72" stroke="#ffd574" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(80 45)"><path d="M6-12A14 14 0 1 0 14 6 11 11 0 1 1 6-12Z" fill="#ffd678"/><path d="M16-14l2.2 4.8 4.8 2.2-4.8 2.2-2.2 4.8-2.2-4.8-4.8-2.2 4.8-2.2z" fill="#fff0b8"/></g>
      <path d="M36 100v8M124 100v8" stroke="#ffd574" stroke-width="1.8"/>
      <circle cx="36" cy="115" r="6.5" fill="#ffb36b"/><circle cx="36" cy="115" r="3.2" fill="#fff0b8"/><circle cx="124" cy="115" r="6.5" fill="#ffb36b"/><circle cx="124" cy="115" r="3.2" fill="#fff0b8"/>
      <rect x="53" y="142" width="40" height="5" rx="2.5" fill="#e8d3ae"/><rect x="57" y="138" width="32" height="5" rx="2.5" fill="#f8e9cb"/>
      <g fill="#ffe7a6"><circle cx="22" cy="72" r="2"/><circle cx="138" cy="68" r="1.8"/><circle cx="27" cy="87" r="1.4"/><circle cx="133" cy="52" r="1.5"/><path d="M144 79l1.7 3.8 3.8 1.7-3.8 1.7-1.7 3.8-1.7-3.8-3.8-1.7 3.8-1.7z" opacity=".8"/></g>
    </svg>`;
  }

  const shops = { lemonade, bakery, boba, sundae, brunch, tea };
  let artUid = 0;
  const shopArt = (type) => (shops[type] ? shops[type](++artUid) : '');

  window.CloudberryArt = { icons, questIcons, brandMark, critter, critterKinds, shopArt };
})();
