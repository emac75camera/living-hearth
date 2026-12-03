import React from 'react';
export function FileCard({children}:{children:React.ReactNode}) {return <main className="page">{children}</main>}
export function Header({title,fact,intro}:{title:string;fact:string;intro:string}) {return <header><p className="eyebrow">{fact}</p><h1>{title}</h1><p className="intro">{intro}</p></header>}
export function Group({label,children}:{label:string;heading?:boolean;children:React.ReactNode}) {return <section><p className="eyebrow">{label}</p>{children}</section>}
export function Closing({children}:{children:React.ReactNode}) {return <footer>{children}</footer>}
