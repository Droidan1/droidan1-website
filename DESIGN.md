---
name: Droidan1
version: "1.0"
description: "Brian Howard’s retail operations and software portfolio"
colors:
  canvas: "#070e19"
  raised: "#0b1421"
  on-dark: "#fbfcfe"
  secondary-on-dark: "#c0cbd9"
  rule-on-dark: "#293341"
  paper: "#f6f8fb"
  ink: "#0c1828"
  secondary-on-light: "#46576a"
  rule-on-light: "#d5dee9"
  primary: "#1265d9"
  primary-hover: "#0d54bb"
  link-on-dark: "#68afff"
  link-on-light: "#125cbb"
typography:
  display: { fontFamily: "Geist", fontWeight: 545, lineHeight: 1.015, letterSpacing: "-0.049em" }
  section: { fontFamily: "Geist", fontWeight: 535, lineHeight: 1.085, letterSpacing: "-0.046em" }
  body: { fontFamily: "Geist", fontWeight: 400, lineHeight: 1.6 }
  action: { fontFamily: "Geist", fontWeight: 550, letterSpacing: "-0.012em" }
---
# Droidan1

This guide accompanies the [Droidan1 homepage](index.html). The primary audience is an owner or operations leader with several stores. The goal is a conversation with Brian about a workflow that needs work. Keep the two independent apps easy to find for people interested in his engineering background.

## 1. First impression

Lead with **“I build software for the people who run stores.”** Put the retail dashboard and the phone workflow in view immediately. Let a visitor recognize a decision they make every day. The opening question in the case study is “Which store needs a call?”

Keep the Droidan1 logo, Geist type, deep navy and blue. The store aisle gives the software a physical setting. The original [public site](https://www.droidan1.dev/) supplies the product screens and the career claims. The [aisle image](assets/retail/store-aisle-20261217.webp) is an AI-generated illustration of an unnamed store. Never identify the scene as a client location.

## 2. Color and contrast

Use the colors in the front matter. Reserve the filled blue button for the main action in each section. Use a lighter blue on the dark background for links, key numbers and the two words “run stores.” Preserve native colors inside screenshots. Never encode a change in a metric through color alone.

The opening, experience, biography and contact areas use navy. The detailed reading sections use pale paper and dark ink. A one-pixel rule separates adjacent sections on the same background. Use a 3px focus outline with 4px clearance, amber on navy and deep blue on paper.

## 3. Type

| Element | Desktop | Phone | Treatment |
| --- | --- | --- | --- |
| Main headline | 53–80px | 36–63px | Three short lines at default zoom. Allow reflow. |
| Section titles | 35–58px | 35px | Sentence case, tightly set |
| Story questions | 26–36px | 26px | Use a question a manager would ask |
| Body | 17–20px | 16–18px | About 40 characters per line in the opening, up to 60 elsewhere |
| Labels and captions | 12–14px | 11–14px | Uppercase only for short section labels |
| Actions | 15–16px | 13–16px | Medium weight, verbs first |

Keep headings readable when the font changes or the page zooms. Use system sans-serif as the fallback. A short blue rule introduces a section label. Use a monospace face only for step numbers.

## 4. Components

- **Navigation** keeps the logo on the left, case study, services, about and product lab in the center, and “Talk to Brian” on the right. Highlight the current section with a line. Leave the contact link visible when the menu collapses.
- **Opening** pairs a solid “See the case study” button with a quieter “How I can help” link. The product image and its caption open the same keyboard-accessible viewer.
- **Experience** uses three clearly labeled facts about Brian’s career. Group the number with its meaning. Revenue managed is a measure of responsibility. It is never a claim about incremental sales.
- **Case study** uses three user-controlled tabs. Give each tab a question, a specific action and an enlarged view of the relevant product detail. Keep “Sample data” visible with every example, including in the image viewer.
- **Services** uses four plain rows separated by rules. Each names a task and describes what a manager could do differently.
- **Media kit** shows both pages together at `#media-kit`. Open either page in the shared viewer and let readers switch pages, zoom or read the same content as text. Keep the PDF download separate.
- **Contact** asks for the number of stores and one recurring issue. Keep a readable, copyable email address alongside the mail link.

## 5. Layout

Use an outer width of 1,312px with roughly 5.6vw side margins. On wide screens the opening splits 46/51 with 3% between the columns. Reading sections use a narrower title column and a wider explanatory column. Use 64–116px between sections and 18–34px between related elements. Let content determine the height of the opening. Avoid a minimum full-screen height.

Preserve deep links to `#work`, `#solutions`, `#approach`, `#diagnostic`, `#lab`, `#media-kit` and `#contact`. Keep the diagnostic, pilot and expansion steps visible together. The engagement starts with a map of one workflow and a proposed pilot. A wider rollout depends on the pilot’s results.

## 6. Depth and motion

Use an 8px radius for buttons and 10–14px for image frames. Reserve natural shadows for screens and devices. Keep the store image dark enough to read the text and retain the product edges. Avoid floating panels around ordinary paragraphs. Use short hover transitions, respect reduced motion and keep all copy visible at load. Skip automatic carousels and scrolling lists of capabilities.

## 7. Editorial rules

Write in Brian’s voice. Prefer a concrete decision, such as a store manager changing a shift plan, over a list of features. Keep the platform private. Use only anonymized screenshots with synthetic data. The labor productivity and shrink figures belong in the biography as reported career results. Do not attribute them to the app without supporting evidence. Keep store openings distinct from the number of locations led.

## 8. Responsive behavior and checks

Switch to a single column and collapsible menu at 800px. At 560px, stack the three experience facts into rows. Aim for 44px minimum interactive height. Leave room for the sticky header at anchor destinations. Support arrow keys, Home and End on the tabs. Support Escape, focus return, zoom and scrolling in the viewer.

For production, preserve the existing static HTML, CSS and JavaScript setup. Serve the optimized images and local font as separate assets. Keep the canonical URL, searchable homepage and versioned stylesheet and script references intact. Test the real email destinations, font fallback, keyboard paths, image loading and mobile Safari before release.

## 9. Prompt for future changes

> Read DESIGN.md first. Use the existing Droidan1 site components. Lead with the decision a retail manager needs to make. Show the relevant public product image with an honest caption and one clear next step. Preserve keyboard access, phone readability, the private deployment boundary and existing links. Check the result on desktop and mobile.

### Reference choices

[VoltAgent’s collection](https://github.com/VoltAgent/awesome-design-md) provides the format. [Retool](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/retool/DESIGN.md) informed the ruled rows and lightweight structure. [Vercel](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/vercel/DESIGN.md) informed Geist sizing and spacing. [Apple](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/apple/DESIGN.md) informed the emphasis on one product view at a time. This guide specifies Droidan1’s own choices.

<details>
<summary>Image source and prompt</summary>

The [store aisle](assets/retail/store-aisle-20261217.webp) was generated with the built-in ImageGen tool. The other images are the existing Droidan1 assets. The final prompt follows.

> Create an exceptionally cinematic editorial photograph for the background of a retail operations consultant's website. Ultra-wide landscape 2.4:1 frame. A real midwestern large-format retail store just before opening, seen at eye level looking down a long well-stocked general merchandise aisle. The vanishing point is at about 72 percent across the photo and a little below center. Dark, soft, quiet shadow fills most of the left half from the side of a close shelf. The right two thirds of the frame are luminous and much brighter, making the retail setting evident, with rows of stocked shelves receding from the right edge, pale blue-white continuous ceiling light strips in strong perspective overhead, steel trusses above, and an inviting pool of light reflected across the polished floor below. Moody deep midnight blue shadows, natural glints of warm gold and muted brick red packaging on the shelves, light bloom around the practical lights, rich tonal contrast. Subtle soft optical focus, shot on a cinema camera with an anamorphic lens. Authentic documentary quality with tactile detail. Keep the top and bottom of the right side visually interesting as the center right will sit behind a product image later. Photograph alone, edge to edge. No visible people, text, legible signage, logos, screens, devices, typography, UI, icons, graphics, watermarks or border.

</details>
