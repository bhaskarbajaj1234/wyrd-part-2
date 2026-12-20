import { TODAY, APPS, ROLES, CLIENTS, ITEMS, MESSAGES } from "./data.js";

const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dn = (iso) => Date.parse(iso.slice(0, 10) + "T00:00:00Z") / 864e5;
const day = (iso) => { const d = new Date(iso.slice(0, 10) + "T00:00:00Z"); return `${DOW[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}`; };
const at = (iso) => { const [h, m] = iso.slice(11).split(":").map(Number); return `${day(iso)}, ${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`; };
const inr = (n) => "₹" + n.toLocaleString("en-IN");
const left = (i) => dn(i.due) - dn(TODAY);
const byDue = (a, b) => a.due.localeCompare(b.due);
const appName = (id) => APPS.find((a) => a.id === id).name;
const client = (id) => CLIENTS.find((c) => c.id === id);

/* ---------- Components (each one is documented on the Design system page) ---------- */
const Tag = (kind, label) => `<span class="tag tag-${kind}">${esc(label)}</span>`;
const WaitTag = (w) => (w === "us" ? Tag("us", "Waiting on us") : Tag("client", "Waiting on client"));
const Btn = (label, { variant = "secondary", href, size = "", attrs = "" } = {}) =>
  href ? `<a class="btn btn-${variant} ${size}" href="${href}">${label}</a>` : `<button class="btn btn-${variant} ${size}" ${attrs}>${label}</button>`;
const Field = ({ label, id, help = "", error = "", value = "", type = "text", placeholder = "" }) =>
  `<div class="field ${error ? "is-error" : ""}"><label for="${id}">${label}</label><input class="input" id="${id}" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" ${error ? 'aria-invalid="true"' : ""}><span class="help">${esc(error || help)}</span></div>`;
const Card = (title, body, { aside = "", cls = "" } = {}) => `<section class="card ${cls}"><div class="card-head"><h2>${title}</h2>${aside}</div>${body}</section>`;
const Alert = (kind, title, body) => `<div class="alert alert-${kind}" role="status"><strong>${title}</strong><span>${body}</span></div>`;
const Empty = (title, body, action = "") => `<div class="empty"><h3>${title}</h3><p>${body}</p>${action}</div>`;
const Tabs = (tabs, active) => `<div class="tabs" role="tablist">${tabs.map((t) => `<button role="tab" data-tab="${t.id}" aria-selected="${t.id === active}">${t.label}<span class="n">${t.n}</span></button>`).join("")}</div>`;
const dueText = (i) => (left(i) < 0 ? `${-left(i)}d overdue` : left(i) === 0 ? "Due today" : `Due ${day(i.due)}`);
const Row = (i, { showClient = true, showApp = true } = {}) =>
  `<a class="trow ${left(i) < 0 ? "is-over" : ""}" href="#/client/${i.client}">
    <span><b>${esc(i.title)}</b><small>${[showClient && client(i.client).name, showApp && appName(i.app), i.note].filter(Boolean).map(esc).join(" · ")}</small></span>
    <span class="due ${left(i) < 0 ? "over" : ""}">${dueText(i)}${i.amount ? `<br><span class="amount">${inr(i.amount)}</span>` : ""}</span>
    ${WaitTag(i.waiting)}
  </a>`;

/* ---------- State ---------- */
let role = "producer", tab = "projects", filter = "";
try { role = localStorage.getItem("role") || role; } catch (e) {}
if (!ROLES[role]) role = "producer";
const myApps = () => ROLES[role].apps;
const mine = () => ITEMS.filter((i) => myApps().includes(i.app));

/* ---------- Navigation ---------- */
function rail(route) {
  const section = route[0] === "client" ? "clients" : route[0];
  const link = (id, label, n = "") => `<a class="nav-link" href="#/${id}" ${section === id ? 'aria-current="page"' : ""}><span>${label}</span><span class="n">${n}</span></a>`;
  const usCount = (id) => ITEMS.filter((i) => i.app === id && i.waiting === "us").length;
  const own = APPS.filter((a) => myApps().includes(a.id)), other = APPS.filter((a) => !myApps().includes(a.id));
  return `<div class="logo">Wyrd</div>
    <label class="role">View as<select class="input" id="role" aria-label="View as">${Object.entries(ROLES).map(([k, r]) => `<option value="${k}" ${k === role ? "selected" : ""}>${r.label}</option>`).join("")}</select></label>
    <nav aria-label="Main">
      ${link("home", "Home", mine().filter((i) => i.waiting === "us").length)}
      <p class="nav-label">Your apps</p>
      ${own.map((a) => link(a.id, a.name, usCount(a.id))).join("")}
      ${other.length ? `<details ${other.some((a) => a.id === section) ? "open" : ""}><summary>Other apps (${other.length})</summary>${other.map((a) => link(a.id, a.name, usCount(a.id))).join("")}</details>` : ""}
      <p class="nav-label">Reference</p>
      ${link("system", "Design system")}
    </nav>
    <div class="rail-foot">${Btn(document.documentElement.dataset.theme === "dark" ? "Light theme" : "Dark theme", { variant: "ghost", size: "btn-sm", attrs: "data-theme-toggle" })}</div>`;
}

/* ---------- Screens ---------- */
function home() {
  const open = mine().filter((i) => i.waiting), us = open.filter((i) => i.waiting === "us").sort(byDue), cl = open.filter((i) => i.waiting === "client").sort(byDue);
  const over = open.filter((i) => left(i) < 0).sort(byDue);
  const call = CLIENTS.filter((c) => c.call).sort((a, b) => a.call.localeCompare(b.call))[0];
  const list = (items, empty) => (items.length ? `<div class="trows">${items.map((i) => Row(i)).join("")}</div>` : Empty("Nothing here", empty));
  return `<div class="stack">
    <header class="page-head"><p class="eyebrow">${day(TODAY)}</p><h1>Today</h1>
      <p>${us.length} waiting on us, ${cl.length} waiting on clients${over.length ? `, ${over.length} overdue` : ""}. Showing ${myApps().map(appName).join(", ")}.</p></header>
    ${over.length ? Alert("danger", `${over.length} overdue`, `Oldest: ${esc(over[0].title)} (${esc(client(over[0].client).name)}, ${-left(over[0])} days).`) : ""}
    ${call ? `<section class="card call-strip"><div><p class="eyebrow">Next call</p><p class="t">${call.call} · ${esc(call.name)}</p></div>${Btn("Open call brief", { variant: "primary", href: "#/client/" + call.id })}</section>` : ""}
    <div class="cols">
      ${Card("Waiting on us", list(us, "Nothing is waiting on you in these apps."), { cls: "on-us", aside: `<span class="muted">${us.length}</span>` })}
      ${Card("Waiting on clients", list(cl, "No client is holding anything up."), { cls: "on-client", aside: `<span class="muted">${cl.length}</span>` })}
    </div></div>`;
}

function appPage(id) {
  const app = APPS.find((a) => a.id === id), cur = ["all", "us", "client"].includes(tab) ? tab : "all";
  const all = ITEMS.filter((i) => i.app === id).sort(byDue), q = filter.trim().toLowerCase();
  const shown = all.filter((i) => (cur === "all" || i.waiting === cur) && (!q || `${i.title} ${client(i.client).name}`.toLowerCase().includes(q)));
  const tabs = [{ id: "all", label: "All", n: all.length }, { id: "us", label: "Waiting on us", n: all.filter((i) => i.waiting === "us").length }, { id: "client", label: "Waiting on client", n: all.filter((i) => i.waiting === "client").length }];
  return `<div class="stack"><header class="page-head"><p class="eyebrow">App</p><h1>${app.name}</h1><p>${app.blurb}</p></header>
    ${Field({ label: "Filter", id: "filter", value: filter, placeholder: "Title or client", help: "" })}
    ${Tabs(tabs, cur)}
    <div class="card" id="rows">${rowsHtml(shown)}</div></div>`;
}
const rowsHtml = (shown) => (shown.length ? `<div class="trows">${shown.map((i) => Row(i, { showApp: false })).join("")}</div>` : Empty("No matches", "Nothing fits this tab and filter. Clear the filter or switch tab."));

function clientsPage() {
  const rows = CLIENTS.map((c) => {
    const its = ITEMS.filter((i) => i.client === c.id), us = its.filter((i) => i.waiting === "us").length, cl = its.filter((i) => i.waiting === "client").length, over = its.filter((i) => left(i) < 0).length;
    const last = MESSAGES.filter((m) => m.client === c.id && m.from === "client").sort((a, b) => b.at.localeCompare(a.at))[0];
    return `<a class="trow ${over ? "is-over" : ""}" href="#/client/${c.id}"><span><b>${esc(c.name)}</b><small>${esc(c.brands)} · Lead: ${esc(c.lead)}${last ? " · Last heard " + day(last.at) : ""}</small></span>
      <span class="due">${c.call ? "Call at " + c.call : "No call today"}</span><span>${Tag("us", us + " on us")} ${Tag("client", cl + " on client")}</span></a>`;
  }).join("");
  return `<div class="stack"><header class="page-head"><p class="eyebrow">App</p><h1>Clients</h1><p>Every client, with what each side owes. Open one to get the call brief.</p></header><div class="card"><div class="trows">${rows}</div></div></div>`;
}

function clientPage(id) {
  const c = client(id); if (!c) return Empty("Client not found", "Check the link or pick a client from the Clients app.", Btn("Go to Clients", { href: "#/clients" }));
  const its = ITEMS.filter((i) => i.client === id).sort(byDue), us = its.filter((i) => i.waiting === "us"), cl = its.filter((i) => i.waiting === "client");
  const thread = MESSAGES.filter((m) => m.client === id).sort((a, b) => b.at.localeCompare(a.at));
  const lastIn = thread.find((m) => m.from === "client"), replied = thread[0] && thread[0].from === "us" ? thread[0] : null;
  const owed = its.filter((i) => i.app === "finance" && i.waiting === "client").reduce((s, i) => s + (i.amount || 0), 0), deal = its.filter((i) => i.app === "sales").reduce((s, i) => s + (i.amount || 0), 0);
  const cur = tab === "thread" || APPS.some((a) => a.id === tab) ? tab : "projects";
  const tabs = [...APPS.map((a) => ({ id: a.id, label: a.name, n: its.filter((i) => i.app === a.id).length })), { id: "thread", label: "Messages", n: thread.length }];
  const tabBody = cur === "thread"
    ? `<div class="thread">${[...thread].reverse().map((m) => `<div class="msg ${m.from}"><p>${esc(m.text)}</p><small>${esc(m.who)} · ${at(m.at)} · ${esc(m.channel)}</small></div>`).join("")}</div>`
    : (its.some((i) => i.app === cur) ? `<div class="trows">${its.filter((i) => i.app === cur).map((i) => Row(i, { showClient: false, showApp: false })).join("")}</div>` : Empty("Nothing open", `No open ${appName(cur).toLowerCase()} items for ${esc(c.name)}.`));
  return `<div class="stack">
    <header class="page-head"><p class="eyebrow">Call brief${c.call ? " · call at " + c.call : ""}</p><h1>${esc(c.name)}</h1><p>${esc(c.brands)} · Account lead ${esc(c.lead)}</p></header>
    ${lastIn ? `<section class="card last"><p class="eyebrow">Last thing they said · ${at(lastIn.at)} · ${esc(lastIn.channel)}</p><blockquote>${esc(lastIn.text)}</blockquote>
      <footer><span>${esc(lastIn.who)}</span>${replied ? Tag("ok", "We replied " + day(replied.at)) : Tag("us", "We have not replied")}</footer></section>` : Alert("info", "No messages yet", "Nothing from this client is on record.")}
    <div class="facts"><div class="fact"><span class="eyebrow">On us</span><b>${us.length}</b></div><div class="fact"><span class="eyebrow">On client</span><b>${cl.length}</b></div><div class="fact"><span class="eyebrow">Unpaid invoices</span><b>${owed ? inr(owed) : "None"}</b></div><div class="fact"><span class="eyebrow">Open deals</span><b>${deal ? inr(deal) : "None"}</b></div></div>
    <div class="cols">
      ${Card("Waiting on us", us.length ? `<div class="trows">${us.map((i) => Row(i, { showClient: false })).join("")}</div>` : Empty("All clear", "We owe this client nothing right now."), { cls: "on-us" })}
      ${Card("Waiting on " + esc(c.name), cl.length ? `<div class="trows">${cl.map((i) => Row(i, { showClient: false })).join("")}</div>` : Empty("All clear", "This client is not holding anything up."), { cls: "on-client" })}
    </div>
    <section>${Tabs(tabs, cur)}<div class="card" id="tabbody">${tabBody}</div></section></div>`;
}

function system() {
  const css = getComputedStyle(document.documentElement), v = (n) => css.getPropertyValue(n).trim();
  const colours = [["paper", "Page"], ["surface", "Cards, inputs"], ["ink", "Text, primary actions"], ["ink-2", "Secondary text"], ["ink-3", "Hints, labels"], ["rule", "Hairlines"], ["us", "Waiting on us"], ["us-bg", "Us, tint"], ["client", "Waiting on client"], ["client-bg", "Client, tint"], ["over", "Overdue, errors"], ["ok", "Done, replied"]];
  const sizes = [["t-2xl", "Page title · Newsreader 500", "Today"], ["t-xl", "Big numbers · Newsreader", "₹4,80,000"], ["t-lg", "Card title, quote · Newsreader", "Waiting on clients"], ["t-md", "Body · Inter 400", "Storyboard v2 approval"], ["t-sm", "Row detail, buttons · Inter", "Sent Tue 15 Dec, no sign-off yet"], ["t-xs", "Labels, tags · Inter caps", "LAST THING THEY SAID"]];
  const sec = (t, body) => `<section class="ds-sec"><h2>${t}</h2>${body}</section>`;
  return `<div class="stack"><header class="page-head"><p class="eyebrow">Reference</p><h1>Design system</h1>
    <p>Two typefaces, one ink colour, two meanings of colour. <b>Blue square</b> = the ball is with us. <b>Amber circle</b> = the ball is with the client. Shape and words repeat the colour, so it never carries meaning alone. Every screen in this app is built only from what is on this page.</p></header>
    ${sec("Colour", `<div class="sw-grid">${colours.map(([n, use]) => `<div class="sw"><i style="background:var(--${n})"></i><span><b>--${n}</b><br>${v("--" + n)}<br>${use}</span></div>`).join("")}</div>`)}
    ${sec("Type scale", `<div>${sizes.map(([n, d, s]) => `<div class="spec"><code>--${n} · ${v("--" + n)}</code><div><div style="font:${n === "t-md" || n === "t-sm" || n === "t-xs" ? "400" : "500"} var(--${n})/1.25 var(--${n === "t-md" || n === "t-sm" || n === "t-xs" ? "sans" : "serif"})">${s}</div><span class="muted">${d}</span></div></div>`).join("")}</div>`)}
    ${sec("Spacing (4px base)", `<div>${["s1", "s2", "s3", "s4", "s5", "s6", "s7"].map((n) => `<div class="spec"><code>--${n} · ${v("--" + n)}</code><span class="bar" style="width:var(--${n})"></span></div>`).join("")}</div>`)}
    ${sec("Button", `<div class="demo">${Btn("Primary", { variant: "primary" })}${Btn("Secondary")}${Btn("Ghost", { variant: "ghost" })}${Btn("Disabled", { attrs: "disabled" })}${Btn("Small", { size: "btn-sm" })}</div><p class="muted">One primary per screen: the thing to do next. Secondary for the rest.</p>`)}
    ${sec("Input", `<div class="cols">${Field({ label: "Client", id: "d1", placeholder: "Search clients", help: "Helper text sits below." })}${Field({ label: "Invoice amount", id: "d2", value: "48O000", error: "Use digits only." })}</div>`)}
    ${sec("Status tag", `<div class="demo">${WaitTag("us")}${WaitTag("client")}${Tag("over", "Overdue")}${Tag("ok", "Done")}${Tag("neutral", "Draft")}</div><p class="muted">Always a label plus a shape. Never colour alone.</p>`)}
    ${sec("Table row", `<div class="card"><div class="trows">${Row(ITEMS[0])}${Row(ITEMS[1])}</div></div><p class="muted">Title and context left, due date and amount right, owner of the next move as the tag. Overdue gets a red edge and the word.</p>`)}
    ${sec("Card", `<div class="cols">${Card("On us", `<div class="card-body">Solid top edge: work we must do.</div>`, { cls: "on-us" })}${Card("On the client", `<div class="card-body">Dashed top edge: work we wait for.</div>`, { cls: "on-client" })}</div>`)}
    ${sec("Tabs", Tabs([{ id: "a", label: "All", n: 12 }, { id: "b", label: "Waiting on us", n: 7 }, { id: "c", label: "Waiting on client", n: 5 }], "b"))}
    ${sec("Empty state", `<div class="card">${Empty("Nothing waiting on you", "Say what is empty and what to do about it, in one line.", Btn("Go to Clients", { href: "#/clients" }))}</div>`)}
    ${sec("Alert", `<div class="stack" style="gap:var(--s3)">${Alert("danger", "2 overdue", "Needs action today.")}${Alert("info", "Heads up", "Neutral information.")}${Alert("ok", "Done", "Confirmation of a finished action.")}</div>`)}</div>`;
}

/* ---------- Router ---------- */
function render() {
  const route = (location.hash.slice(2) || "home").split("/");
  const [r, arg] = route;
  const ids = APPS.map((a) => a.id);
  let html;
  if (r === "client") html = clientPage(arg);
  else if (r === "clients") html = clientsPage();
  else if (ids.includes(r)) html = appPage(r);
  else if (r === "system") html = system();
  else html = home();
  $("#rail").innerHTML = rail(route);
  $("#page").innerHTML = html;
  document.title = "Wyrd";
}

addEventListener("hashchange", () => { tab = ""; filter = ""; render(); $("#page").focus(); window.scrollTo(0, 0); });
document.addEventListener("click", (e) => {
  const t = e.target.closest("button"); if (!t) return;
  if (t.dataset.tab) {
    tab = t.dataset.tab; render();
  } else if (t.hasAttribute("data-theme-toggle")) {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next; try { localStorage.setItem("theme", next); } catch (err) {} render();
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "role") { role = e.target.value; try { localStorage.setItem("role", role); } catch (err) {} location.hash = "#/home"; render(); }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "filter") {
    filter = e.target.value;
    const r = location.hash.slice(2).split("/")[0], q = filter.trim().toLowerCase();
    const shown = ITEMS.filter((i) => i.app === r).sort(byDue).filter((i) => (!["us", "client"].includes(tab) || i.waiting === tab) && (!q || `${i.title} ${client(i.client).name}`.toLowerCase().includes(q)));
    $("#rows").innerHTML = rowsHtml(shown);
  }
});
render();
