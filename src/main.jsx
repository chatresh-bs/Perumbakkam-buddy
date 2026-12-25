import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, MapPin, MessageCircle, School, HeartPulse, Bus, Trees, ShoppingBag, ArrowUpRight, Menu, X, Send, Info, Compass, BookOpen, Sparkles } from "lucide-react";
import places from "./places.json";
import "./style.css";

const categories = [
  {name:"All places", icon:Compass, color:"blue"},
  {name:"Healthcare", icon:HeartPulse, color:"red"},
  {name:"Education", icon:School, color:"purple"},
  {name:"Transport", icon:Bus, color:"amber"},
  {name:"Parks & Nature", icon:Trees, color:"green"},
  {name:"Daily Needs", icon:ShoppingBag, color:"pink"},
];
const faqs = [
  {q:"Where can I find a hospital in Perumbakkam?", keys:["hospital","doctor","clinic","medical"], answer:"Some healthcare listings in this guide include Gleneagles HealthCity, C-DOT Hospital, Sholinganallur Government Peripheral Hospital, Priya Hospital and SV Hospital. Please check the listing and call the facility to confirm services and timings. For an emergency, contact India's emergency number 112."},
  {q:"Which schools are in Perumbakkam?", keys:["school","education","study","student"], answer:"School listings in this guide include ORCHIDS The International School, Bharathi Vidyalaya, BVM Global, Sri Chaitanya Techno School and NPS International. Contact each school directly for admissions, classes and current campus details."},
  {q:"How can I travel by bus?", keys:["bus","transport","travel","route","stop"], answer:"Jaya Nagar, Indira Nagar and Valluvar Nagar bus stops are mentioned in locality directories. Bus routes and timings can change, so check the official MTC information or the stop before travelling."},
  {q:"Are there parks or outdoor places?", keys:["park","lake","play","nature","walk"], answer:"Perumbakkam Lake and listings such as Bollineni Hillside Park, VGP Prabhu Nagar Park and Radha Nagar Park may be useful places to explore. Please verify public access, safety and opening hours locally."},
  {q:"Where can I buy daily essentials?", keys:["shop","shopping","grocery","supermarket","daily","market"], answer:"NRS Complex is mentioned in a locality overview. Use the Daily Needs category for the starter listing and check the map for current shops nearby."},
  {q:"What areas are near Perumbakkam?", keys:["nearby","neighbour","neighbor","medavakkam","sholinganallur","sithalapakkam"], answer:"Perumbakkam is near Medavakkam, Sholinganallur and Sithalapakkam. Exact travel distance depends on your starting point and route."},
  {q:"What is the PIN code of Perumbakkam?", keys:["pin","pincode","postal"], answer:"Perumbakkam addresses may use different PIN codes depending on the exact pocket. Check the PIN code against the specific street or address before mailing anything."},
  {q:"Can I trust every answer from this assistant?", keys:["trust","correct","accurate","reliable","wrong"], answer:"No. This is a student project prototype with a small starter directory. Some details may change or need checking. Always confirm important information with the place itself or an official source."}
];

function App(){
 const [query,setQuery]=useState("");
 const [category,setCategory]=useState("All places");
 const [tab,setTab]=useState("Explore");
 const [chatInput,setChatInput]=useState("");
 const [messages,setMessages]=useState([{from:"bot",text:"Vanakkam! 👋 I'm Buddy. Ask me about hospitals, schools, buses, parks or daily needs in Perumbakkam."}]);
 const [menu,setMenu]=useState(false);
 const filtered=useMemo(()=>places.filter(p=>(category==="All places"||p.category===category)&&(`${p.name} ${p.area} ${p.description} ${p.category}`).toLowerCase().includes(query.toLowerCase())),[query,category]);
 const ask=(text)=>{
   const clean=text.trim(); if(!clean)return;
   const normalized=clean.toLowerCase();
   const match=faqs.find(f=>f.keys.some(k=>normalized.includes(k)));
   let answer=match?.answer;
   if(!answer){
     const hits=places.filter(p=>`${p.name} ${p.category} ${p.area}`.toLowerCase().split(/\s+/).some(w=>w.length>3&&normalized.includes(w)));
     answer=hits.length?`I found these related listings: ${hits.slice(0,4).map(p=>p.name).join(", ")}. Please open the Explore tab to see details and check the source.`:"I don't have a reliable answer for that yet. Try asking about hospitals, schools, bus stops, parks, shopping or nearby areas. You can also search the directory.";
   }
   setMessages(m=>[...m,{from:"you",text:clean},{from:"bot",text:answer}]);setChatInput("");
 };
 const openMap=(p)=>window.open(`https://www.openstreetmap.org/search?query=${encodeURIComponent(p.name+" "+p.area)}`,"_blank","noopener,noreferrer");
 return <div className="app">
  <header className="topbar"><div className="brand"><div className="brandmark">PB</div><div><b>Perumbakkam Buddy</b><small>Your neighbourhood guide</small></div></div><button className="menuBtn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button><nav className={menu?"show":""}><button className={tab==="Explore"?"active":""} onClick={()=>{setTab("Explore");setMenu(false)}}>Explore places</button><button className={tab==="Ask Buddy"?"active":""} onClick={()=>{setTab("Ask Buddy");setMenu(false)}}>Ask Buddy</button><button className={tab==="About"?"active":""} onClick={()=>{setTab("About");setMenu(false)}}>About</button></nav></header>
  <main>
   <section className="hero"><div className="heroText"><div className="eyebrow"><Sparkles size={15}/> STUDENT COMMUNITY PROJECT</div><h1>Discover <span>Perumbakkam.</span></h1><p>Find useful places, learn about your neighbourhood and get answers to everyday questions.</p><div className="heroActions"><button className="primary" onClick={()=>setTab("Explore")}>Explore locality <ArrowUpRight size={17}/></button><button className="secondary" onClick={()=>setTab("Ask Buddy")}><MessageCircle size={17}/> Ask Buddy</button></div></div><div className="heroArt"><div className="sun"></div><div className="hill hill1"></div><div className="hill hill2"></div><div className="littleHouse">⌂</div><div className="buddy">🤖</div><div className="artLabel">Vanakkam!</div></div></section>
   <div className="notice"><Info size={17}/><span><b>Student project prototype:</b> Listings are starter research, not live data. Please verify addresses, phone numbers, opening hours and public access before relying on them.</span></div>
   {tab==="Explore"&&<><section className="sectionHead"><div><div className="eyebrow">LOCALITY DIRECTORY</div><h2>What are you looking for?</h2><p>Browse useful places around Perumbakkam.</p></div><span className="count">{places.length} starter listings</span></section>
    <div className="categoryGrid">{categories.map(c=>{const Icon=c.icon;return <button key={c.name} className={`category ${category===c.name?"selected":""}`} onClick={()=>setCategory(c.name)}><span className={`catIcon ${c.color}`}><Icon size={21}/></span><b>{c.name}</b></button>})}</div>
    <div className="searchRow"><div className="searchBox"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search places, streets or services..."/></div><span className="resultCount">{filtered.length} results</span></div>
    <div className="placeGrid">{filtered.map(p=><article className="placeCard" key={p.id}><div className="placeTop"><span className="placeCategory">{p.category}</span><span className="pin"><MapPin size={15}/></span></div><h3>{p.name}</h3><p className="placeArea">{p.area}</p><p className="placeDesc">{p.description}</p>{p.phone&&<p className="phone">☎ {p.phone}</p>}<div className="cardBottom"><span className="verify">ⓘ {p.verified}</span><button onClick={()=>openMap(p)}>View map <ArrowUpRight size={15}/></button></div><a className="source" href={p.sourceUrl} target="_blank" rel="noreferrer">Source: {p.source}</a></article>)}</div>
    {filtered.length===0&&<div className="empty">No matching places. Try another search or category.</div>}
   </>}
   {tab==="Ask Buddy"&&<section className="chatSection"><div className="sectionHead"><div><div className="eyebrow">YOUR LOCALITY ASSISTANT</div><h2>Ask Buddy 🤖</h2><p>Try one of the suggested questions or type your own.</p></div></div><div className="suggestions">{["Where can I find a hospital?","Which schools are nearby?","How can I travel by bus?","Are there parks in Perumbakkam?"].map(q=><button key={q} onClick={()=>ask(q)}>{q}</button>)}</div><div className="chatBox"><div className="chatMessages">{messages.map((m,i)=><div key={i} className={`bubble ${m.from}`}>{m.from==="bot"&&<span className="botIcon">🤖</span>}{m.text}</div>)}</div><form className="chatForm" onSubmit={e=>{e.preventDefault();ask(chatInput)}}><input value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder="Ask about Perumbakkam..." /><button aria-label="Send question"><Send size={18}/></button></form></div><p className="smallNote">Buddy uses a small set of prepared answers and directory entries. It is not a live AI service and may not understand every question.</p></section>}
   {tab==="About"&&<section className="aboutSection"><div className="eyebrow">ABOUT THE PROJECT</div><h2>Technology that helps our community.</h2><p>Perumbakkam Buddy is a Class VII community-awareness project. It shows how a simple digital assistant can help a new student learn about important places in a neighbourhood.</p><div className="aboutCards"><div><BookOpen/><b>Learn</b><p>Discover schools, healthcare, transport and public spaces.</p></div><div><Search/><b>Find</b><p>Search a starter directory of useful local places.</p></div><div><MessageCircle/><b>Ask</b><p>Use prepared questions to understand how a chatbot responds.</p></div></div><h3>How does Buddy work?</h3><ol><li>A student types a question.</li><li>Buddy checks the words in the question.</li><li>It finds a matching prepared answer or directory listing.</li><li>If it cannot answer, it says so instead of guessing.</li></ol><p className="smallNote">This project does not collect personal information. Do not enter private details into the app.</p></section>}
  </main>
  <footer><div className="footerBrand">Perumbakkam Buddy <span>•</span> Made for learning</div><div>Local information can change. Always verify before visiting.</div></footer>
 </div>
}
createRoot(document.getElementById("root")).render(<App/>);
