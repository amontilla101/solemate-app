[README.md](https://github.com/user-attachments/files/35752430/README.md)
# SoleMate

> SoleMate is a simple repair-tracking website and SMS reminder tool that helps a Bronx shoe repair shop owner and his wife replace lost paper tickets and manual phone calls with digital receipts and automatic pickup alerts.
> 

**Partner:** Shoe maker business at the Bronx · **Partner's role:** Owner/shoe maker · **Team:** Alexa Montilla (myself) · **Course:** CMP 464/343 Product 2 · **Last updated:** November 28, 2026 · **Live demo:** [deployment URL, video link, or "see Demo section"]

---

## 1. About the Partner

A Bronx shoe repair shop run by the owner (who handles all the hands-on cobbling) and his wife (who manages customer intake). They serve local residents dropping off everyday and specialty footwear, and want to replace lost paper tickets and manual phone calls with a simple, large-text system that automates pickup reminders and recovers the $150–$280/month lost on unclaimed shoes.

---

## 2. Discovery Log

### Conversation #1 · November 19, 2026 · in person · with owner/shoe maker

- **Their goals:** Keep repairs moving at the bench **without** constant interruptions.
- **How the work happens today:** Starts the day taking phone calls, then fixes shoes by difficulty, minor ones first.
- **Pain points** (how often · what it costs):
    - Calls and voicemails about ready shoes · time away from repairs
    - Unclaimed, unpaid shoes: "rarely" · lost materials and time, $150-$280 around a month.
    - Lost paper tickets: Maybe 4-5 times a week · extra time searching and unsure which pair is theirs.
- **Tools they use now:**
    - Paper tickets, with a copy kept in a folder.
    - Phone calls, voicemails, and sometimes texts (WhatsApp).
    - Google Forms, filled out by his wife and him, sometimes.
- **What they've tried / wish existed:**
    - He has tried Google Forms to record orders.
    - He wishes customers wouldn't lose their receipts.
- **Best quote:** "I'm so busy doing other people's shoes I tend to lose track with the new ones."

### Conversation #2 · November 23, 2026 · in person · with owner/shoe maker

- **Their goals:** Use tools that are simple enough for him and his wife.
- **How the work happens today:**
    - His wife sets up the Google Forms since she is more of a tech person.
    - She fills out a form for each customer with their name, phone number, shoe type, pickup day and time, repair type, and cost.
- **Pain points** (how often · what it costs):
    - Retrying unanswered calls: [how often?] · depends on him remembering, which costs time and risks missed pickups.
- **Tools they use now:**
    - Google Forms is the only technology, set up by his wife.
    - A computer with a big screen, since large text is easier to read at their age.
    - Phone calls, voicemails, and sometimes texts (WhatsApp).
- **What they've tried / wish existed:**
    - He has tried Google Forms to record orders.
    - He wishes for something like a QR code for his store.
- **Best quote:** "I know they have like a QR code now these days, so I wish for something like that for my store one day."

---

## 3. Workflow Map (today)

```mermaid
flowchart TD
A[Shoe is newly fixed] --> B[Calls customer to say shoes are ready 🔁🔴] --> C[Fixes other shoes while waiting] --> D[Shoe still not picked up] --> E[Money loss 🕳️]
```

---

## 4. Problem Statement

> When customers drop off shoes, the shoemaker struggles to track orders and reach customers when repairs are ready, costing him time at the bench and money in unclaimed shoes. This happens because orders live in paper tickets, Google Forms, and phone calls that don't connect. Right now he calls customers one by one and digs through paper records, but this falls short when customers lose tickets or he forgets to follow up.
> 

**They'll know this is solved when:** customers can look up their own repair status and get an automatic message when shoes are ready

---

## 5. Existing vs Desired Solutions

| Area | Today (existing) | Desired | Gap |
| --- | --- | --- | --- |
| Adding customers’ info | Notebook + Google form | A simpler way to add information | Phone numbers can get mixed up and notebook pages can run out |
| Reminders | Calling customers | Automatic text reminder that their shoes are ready to pick up | Forgets to call, which costs $150-$280 a month |
| Papers (receipts)  | Physical receipts  | A digital receipt  | Customers lose their receipts |

**Solution type:** A mix of automation and a simple custom website. ***Why does this fit your partner?** The website replaces the notebook and Google Form with one intake page that he and his wife fill out on their computer, so entering information stays familiar. Automation sends a text when shoes are ready, which replaces the one-by-one calls and the need to remember to retry, and that is where the $150-$280 a month is lost. Each customer also gets a digital receipt with a QR code that opens their repair status, so a lost paper receipt is no longer a problem. Large text and a simple layout match how they work every day.*

---

## 6. Features & Benefits

| Feature (what it does) | Benefit for the partner | MVP or Later? |
| --- | --- | --- |
| Easy fill-out form + Large-text intake form | Replaces paper notebooks and Google Forms with one clean, easy-to-read screen for the owner and his wife. | MVP |
| 1-click "Ready for Pickup" SMS | Owner clicks one button when shoes are done; sends an automatic text reminder instead of making manual phone calls. | MVP |
| Digital receipt | Automatically texts the customer a receipt link after intake so lost paper tickets are no longer an issue. | MVP |
| QR Code | Scan the code to confirm customers’ orders  | Later |
|  |  |  |

## **MVP (2–3 features):**

- Fill-out form
- Reminder notifications
- Digital receipts

## **Later:**

- QR Code

## **Not doing:**

Online credit card payments, inventory tracking, or mobile app downloads (customers just open a web link from their text message).

---

## 7. Tech Stack & Architecture

### Surface

- **Surface:** Website (+ simple interface)
- **Why:** The owner and his wife are comfortable using computers, where they spend the time inputing customer’s information.

### Stack

| Piece | Choice | Why |
| --- | --- | --- |
| Front end / interface | Next.js (React) + Tailwind CSS | Lets us build a clean, high-contrast interface with extra-large fonts and big buttons tailored to the owner's large computer monitor, plus a mobile-friendly receipt page for customers. |
| Back end / automation logic | Next.js Server Actions / API Routes | Handles saving new repair orders, updating order status (In Progress → Ready → Picked Up), and automatically triggering text messages in one unified codebase. |
| Data | PostgreSQL (Supabase)** | Stores customer names, phone numbers, shoe details, repair costs, and order statuses reliably in one place instead of separate paper folders and Google Forms. |
| Outside services / APIs | Twilio (SMS API)** | Sends automatic text messages to customers when their order is created (digital receipt link) and when the owner marks their shoes as "Ready for Pickup.” |
| Hosting / where it runs | Vercel | Provides fast, reliable cloud hosting with automatic deployments from GitHub so the shop can access the dashboard from their computer browser anytime. |

### Architecture

*Show how a trigger or request flows through the system.*

```mermaid
flowchart LR
  T["Trigger: Owner/wife submits intake form, clicks 'Ready'"] --> L["Logic: Next.js API saves order & checks status"] --> D[("Data: Supabase PostgreSQL (Customers & Orders)")]
  L --> A["Action: Twilio sends SMS receipt / pickup alert to customer"]
```

---

## 8. Solution Brief (for your partner)

*One page, written in **plain language**: no tech jargon. You should be able to hand this to your partner.*

**The problem we heard:** You spend time away from the workbench calling customers whose shoes are ready, and you feel like "I'm so busy doing other people's shoes I tend to lose track with the new ones." When paper tickets get misplaced or calls go unanswered, uncollected repairs can cost the shop around $150–$280 a month.

**What we're building:** We are building **SoleMate**, a clear, large-text screen for your shop computer where you log each shoe repair once and send digital receipts and pickup text reminders. It brings together your drop-offs, active invoices, monthly customer pickup history, material expenses, and shop settings in one easy-to-read place.

**How it will help:** 

- **Time saved:** Fewer stops away from the cobbling bench to dial numbers, leave voicemails, or hunt through paper folders for lost tickets.
- **Money saved:** Timely pickup reminders and clear invoice tracking help bring customers in sooner so finished shoes don't sit unclaimed—protecting that $150–$280/month—while letting you track supply costs and restock dates in one spot.
- **Fewer mistakes:** Customers have a digital receipt instead of a easily lost slip of paper, and you can see at a glance which repairs are still waiting on pickup or payment.

**What you'll need to do:** Simple! Fill out the simple drop-off form when a customer brings in shoes (just like your current intake steps), click to mark shoes ready or send a reminder when they are finished, and add materials or shop updates when needed.

**What it won't do (yet):** It won't process online credit card payments (customers still pay in person) or generate printable QR code tags for individual shoe pairs yet.

---

## 9. Demo

*Screenshots, a GIF, a video (under 2 min), or a live link. For automations, show the whole flow from trigger to result.*

![Screenshot](SoleMate/Screenshot_2026-11-29_at_23.23.14.png)

![Screenshot](SoleMate/Screenshot_2026-11-30_at_17.54.44.png)

![Screenshot](SoleMate/Screenshot_2026-11-30_at_17.55.59.png)

---

## 10. Partner Feedback

Date and format: [November 29, 2026 · in person with shoe maker]

- Owner: "My brain feels relax. I can see the history and the in-progress. Now I don’t have to worry about who to call or worrying about their tickets losing since they can get a reminder through their text. This feels smooth and easy, especially for my old-time myself who is decent in technology.”"
- Wife: "I actually find this more suitable than Google Forms. I can now actually review the history and input new customer shoes, quickly."

**What worked:What didn't / was confusing:What they'd want next:**

- **What worked:**
    - Showing both in-progress repairs and past pickup history clearly in one view gave the owner peace of mind and reduced mental load at the bench.
    - Text reminders and digital receipts addressed his worry about who to call and lost paper tickets in a smooth, approachable interface suited to someone experienced with basic tech.
    - Faster customer shoe intake and easy history review made the workflow noticeably better than using Google Forms for his wife.
- **What didn't / was confusing:**
    - Nothing major was flagged as confusing during the walkthrough; the layout felt smooth and easy to follow for both of them.
- **What they'd want next:**
    - QR code support for orders/receipts, as noted in earlier discovery conversations.
    - Connecting live SMS delivery and persistent database storage so orders stay saved across sessions and text real customer numbers automatically.

---

## 11. Team *(pairs only)*

| Teammate | What I did (discovery, features, files) |
| --- | --- |
| Alexa Montilla | Conducted in-person discovery and partner feedback sessions with the Bronx shoe repair shop owner and his wife; wrote the product spec and solution brief; built the **SoleMate** Next.js dashboard (`app/layout.tsx` and `app/page.tsx`) with custom typography (**Neuton** and **Montserrat**), Midnight Blue (`#191970`) sidebar, drop-off intake, active invoices, monthly customer pickup history with `"Present -"` prefixes, purchases & expenses tracking, and shop settings. |

---

## 12. What We Learned

*What you didn't know at first, how you figured it out (which tools, tutorials and AI), where the AI got it wrong, and what you'd do differently.*
