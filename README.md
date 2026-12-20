# Wyrd: five apps, one home

One app that holds Projects, Clients, Finance, Hiring and Sales for a small production studio, built on a small design system. No build step: plain HTML, CSS and JavaScript.

- **Live link:** _add your URL here_
- Same fictional studio and clients as my Part 1 submission (Sunrise Foods, Kestrel Motors, Bloom Skincare, Northwind Telecom, Halo Jewellers).

## The idea

Five tools fail the same way: nobody can tell, at a glance, whose move it is. So the whole app shares **one item model** (`data.js`): every open item belongs to an app and a client, and is either **waiting on us** or **waiting on the client**. Each app page, Home and the client page are different views of the same list.

That distinction has one visual language everywhere: a **blue square** tag and solid card edge for "us", an **amber circle** tag and dashed card edge for "client". Colour is always backed by a shape and words.

## Navigation

- A left rail with **Home**, your apps (each with a count of what is waiting on us), then the **Design system**.
- **View as** switches the person. An editor (Projects + Clients) sees only those two as "Your apps", Home shows only their items, and the other three sit in a collapsed "Other apps" group, still one click away, so nobody is locked out or lost.
- On a phone the rail becomes a wrapping strip at the top.

## Screens

- **Home** (`#/home`): what needs me today across all my apps, split into waiting on us / waiting on clients, overdue first, plus the next client call.
- **Call brief** (`#/client/sunrise`): built for the 10 minutes before a call. The **last thing the client said** is the first thing under the title, with whether we have replied. Then four numbers (on us, on client, unpaid invoices, open deals), the two waiting lists side by side, and tabs for each of the five apps plus the message thread. It pulls from every app regardless of "View as", because a call needs everything.
- **App pages** (`#/projects` … `#/sales`) and **Clients**: filterable lists in the same row component.
- **Design system** (`#/system`): colour, type scale, spacing and 8 components (button, input, table row, status tag, card, tabs, empty state, alert). The page reads the live CSS tokens and renders the real components, so it cannot drift from the app.

## Decisions

- **Two typefaces, one ink colour, two meanings of colour.** No gradients, shadows or icons; hierarchy comes from type, rules and spacing.
- **A fixed "today"** (Mon 21 Dec 2026, in `data.js`) so overdue maths stays stable in the demo.
- **Empty states** say what is empty and what to do next.
- **Light and dark** themes from the same tokens.

## Run it

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 (ES modules need a server; `file://` will not work). Deploy the repo root as a static site on GitHub Pages, Vercel or Netlify, with no build command.

## Not done

Real data and edits (it is read-only sample data), keyboard shortcuts for the rail, and a proper date picker component.

## How I used AI tools

I used Claude (Anthropic) to draft the code and sample data from my brief. _Edit this paragraph to say what you decided and checked yourself: the item model, the us/client signal, the role views, and your own testing in the browser._
