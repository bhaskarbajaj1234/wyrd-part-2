// Sample data for one made-up studio. TODAY is fixed so the demo never goes stale.
export const TODAY = "2026-12-21";

export const APPS = [
  { id: "projects", name: "Projects", blurb: "Jobs in production, from storyboard to delivery." },
  { id: "clients", name: "Clients", blurb: "Relationship work: reviews, contracts, guidelines." },
  { id: "finance", name: "Finance", blurb: "Invoices, purchase orders and approvals." },
  { id: "hiring", name: "Hiring", blurb: "Open roles and freelancers we need for client work." },
  { id: "sales", name: "Sales", blurb: "Proposals, renewals and extensions." },
];

export const ROLES = {
  producer: { label: "Riya Menon · Producer", apps: ["projects", "clients", "finance", "hiring", "sales"] },
  editor: { label: "Pranav Shah · Editor", apps: ["projects", "clients"] },
  account: { label: "Arjun Kale · Account manager", apps: ["clients", "finance", "sales"] },
};

export const CLIENTS = [
  { id: "sunrise", name: "Sunrise Foods", brands: "Sunrise Chai, Sunrise Oats", lead: "Riya Menon", call: "11:30" },
  { id: "kestrel", name: "Kestrel Motors", brands: "Kestrel EV", lead: "Arjun Kale", call: null },
  { id: "bloom", name: "Bloom Skincare", brands: "Bloom Glow, Bloom Men", lead: "Riya Menon", call: "16:00" },
  { id: "northwind", name: "Northwind Telecom", brands: "Northwind 5G", lead: "Arjun Kale", call: null },
  { id: "halo", name: "Halo Jewellers", brands: "Halo Bridal", lead: "Arjun Kale", call: null },
];

// waiting: "us" = we must act, "client" = we are blocked on them
export const ITEMS = [
  { id: "p1", app: "projects", client: "sunrise", title: "Oats launch film: storyboard v2 approval", waiting: "client", due: "2026-12-19", note: "Sent Tue 15 Dec, no sign-off yet" },
  { id: "p2", app: "projects", client: "sunrise", title: "Chai 30s final sound mix", waiting: "us", due: "2026-12-22", note: "Mix is with Jia, master due Tuesday" },
  { id: "c1", app: "clients", client: "sunrise", title: "Brand guidelines v3", waiting: "client", due: "2026-12-18", note: "Needed for the Oats colour grade" },
  { id: "f1", app: "finance", client: "sunrise", title: "INV-2038 · Chai shoot balance", waiting: "client", due: "2026-12-10", amount: 480000, note: "Second reminder sent Fri" },
  { id: "f2", app: "finance", client: "sunrise", title: "PO for Oats reels", waiting: "client", due: "2026-12-23", note: "Client says it is with their finance team" },
  { id: "s1", app: "sales", client: "sunrise", title: "Q1 retainer proposal", waiting: "us", due: "2026-12-22", amount: 1800000, note: "Revise pricing after Meera's feedback" },
  { id: "h1", app: "hiring", client: "sunrise", title: "Contract editor for Oats edit, 2 weeks", waiting: "us", due: "2026-12-24", note: "3 candidates to shortlist" },

  { id: "p3", app: "projects", client: "kestrel", title: "EV teaser: colour grade notes", waiting: "us", due: "2026-12-21", note: "Notes came in Friday" },
  { id: "f3", app: "finance", client: "kestrel", title: "INV-2041 · Teaser edit", waiting: "client", due: "2026-12-09", amount: 620000, note: "12 days overdue" },
  { id: "s2", app: "sales", client: "kestrel", title: "Dealer film extension", waiting: "client", due: "2026-12-28", amount: 950000, note: "Verbal yes, waiting for it in writing" },
  { id: "c2", app: "clients", client: "kestrel", title: "Usage-rights clause in contract", waiting: "us", due: "2026-12-22", note: "Legal review back from our side" },
  { id: "h2", app: "hiring", client: "kestrel", title: "Motion designer, contract", waiting: "us", due: "2026-12-23", note: "Offer to send" },

  { id: "p4", app: "projects", client: "bloom", title: "Glow campaign: thumbnails x3", waiting: "client", due: "2026-12-20", note: "Options sent Thursday" },
  { id: "p5", app: "projects", client: "bloom", title: "Bloom Men reel captions", waiting: "us", due: "2026-12-21", note: "Draft with Mihir" },
  { id: "f4", app: "finance", client: "bloom", title: "Model fees expense approval", waiting: "us", due: "2026-12-21", amount: 110000, note: "Needs sign-off before payout" },
  { id: "c3", app: "clients", client: "bloom", title: "Quarterly review deck", waiting: "us", due: "2026-12-23", note: "Covers Oct to Dec" },

  { id: "p6", app: "projects", client: "northwind", title: "5G explainer: offline cut", waiting: "us", due: "2026-12-20", note: "Editor on leave Friday, now catching up" },
  { id: "s3", app: "sales", client: "northwind", title: "Annual content plan renewal", waiting: "client", due: "2026-12-30", amount: 2400000, note: "Their procurement reviews it in January" },
  { id: "f5", app: "finance", client: "northwind", title: "INV-2046 · Explainer milestone 1", waiting: "client", due: "2026-12-28", amount: 340000, note: "Not yet due" },

  { id: "p7", app: "projects", client: "halo", title: "Bridal film: final delivery sign-off", waiting: "client", due: "2026-12-22", note: "Delivered Friday evening" },
  { id: "f6", app: "finance", client: "halo", title: "Advance invoice for January shoot", waiting: "us", due: "2026-12-22", amount: 200000, note: "Shoot confirmed, invoice not raised" },
  { id: "s4", app: "sales", client: "halo", title: "Wedding-season campaign proposal", waiting: "us", due: "2026-12-24", note: "Scope agreed on call, document pending" },
  { id: "h3", app: "hiring", client: "halo", title: "Jewellery photographer, freelance", waiting: "us", due: "2026-12-26", note: "Portfolio review" },
];

export const MESSAGES = [
  { client: "sunrise", from: "client", who: "Meera Rao, Brand lead", at: "2026-12-18T17:42", channel: "WhatsApp", text: "Storyboard looks close but scene two still feels busy. Can we get a simpler version before we lock it? Also the PO for the reels is with finance, it should reach you Monday." },
  { client: "sunrise", from: "us", who: "Riya Menon", at: "2026-12-17T11:05", channel: "Email", text: "Attached storyboard v2 with the new product shot order. Happy to walk through it on a call." },
  { client: "kestrel", from: "client", who: "Dev Sharma, Marketing head", at: "2026-12-19T10:15", channel: "Email", text: "Colour notes attached. The blues in the night shots are too cold, and please do not touch the grille close-up. Invoice is with accounts, will chase." },
  { client: "bloom", from: "client", who: "Anika Bose, Brand manager", at: "2026-12-20T20:30", channel: "WhatsApp", text: "Option 2 for the thumbnails, but with the second headline. Can you also confirm Men's reel timing for Wednesday?" },
  { client: "northwind", from: "client", who: "Sahil Arora, Procurement", at: "2026-12-16T15:00", channel: "Email", text: "We will review the renewal in the first week of January. Please keep the current rates valid till then." },
  { client: "northwind", from: "us", who: "Arjun Kale", at: "2026-12-17T09:40", channel: "Email", text: "Confirmed, rates stay valid till 15 January." },
  { client: "halo", from: "client", who: "Ritu Jain, Creative director", at: "2026-12-19T19:10", channel: "WhatsApp", text: "Watched the final film twice, we love it. Sharing with the family tonight, formal sign-off tomorrow." },
];
