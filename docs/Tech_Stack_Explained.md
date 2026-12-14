# Cardfile: Tech Stack Explained

For every technology in the project, this file says:
- **What it is:** a simple meaning
- **What it does in Cardfile:** where you can see it in our project
- **Why we used it:** the reason to tell the teacher
- 💬 **One-line viva answer** to say if you're asked

---

## Quick overview

| Part | Technologies |
|---|---|
| Front end | React, React DOM, Vite, React Router, Axios, Tailwind CSS, Lucide icons, EJS |
| Back end | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Login & security | JWT, bcrypt, Helmet, CORS, express-rate-limit |
| Input checking | express-validator, validator |
| Files & photos | Multer, Cloudinary |
| CSV | csv-parse, @json2csv/node |
| Speed | Redis / in-memory cache |
| Logs & settings | Winston, Morgan, dotenv, EventEmitter |
| Testing & code quality | node:test, Supertest, mongodb-memory-server, Postman, ESLint |
| Cloud and deployment | GitHub Actions, Render, Vercel (plus MongoDB Atlas and Cloudinary above) |

**Stack name:** **MERN** = **M**ongoDB + **E**xpress + **R**eact + **N**ode.js. All four use JavaScript, so the whole team works in one language.

---

## 1. Front end (what the user sees)

### React
- **What it is:** A JavaScript library, made by Meta, for building user interfaces from small reusable pieces called **components**.
- **What it does in Cardfile:** Every page of the app is built with it: Dashboard, Contacts, Contact Detail, Lists, Follow-ups, Import, Trash and Admin. Components such as `ContactForm` and the buttons and cards in `ui.jsx` are reused on many pages.
- **Why we used it:**
  - The page updates **without reloading**, for example when you add a contact.
  - Components are written once and reused.
  - It's the most popular front-end library and part of our syllabus.
- **Hooks we used:**
  - `useState`: data that changes, like form input.
  - `useEffect`: runs code after the page shows, like loading data.
  - `useReducer`: login state (signed in / signed out).
  - `useContext`: shares data across pages, like the logged-in user and toast messages.
  - **Custom hooks:** `useApi` (loading data), `useDebounce` (search waits until typing stops), `useCountUp` (animated numbers).
- 💬 *"React builds the UI from reusable components and updates only the changed part of the page, using the virtual DOM."*

### React DOM
- **What it is:** The part of React that puts components onto the real web page in the browser.
- **What it does in Cardfile:** `main.jsx` uses it to start the whole app inside `index.html`.
- **Why we used it:** React needs it to work in a browser.
- 💬 *"React DOM renders our React components into the browser page."*

### Vite
- **What it is:** A tool that **runs the React app during development** and **builds** it into small, fast files for the final website.
- **What it does in Cardfile:** `npm run dev` inside `client` starts it, and `npm run build` makes the `dist` folder. It also forwards `/api` requests to our Express server during development (a proxy).
- **Why we used it:** It's very fast, and the page updates instantly when code is saved. It's the recommended way to start a React app today.
- 💬 *"Vite is our React development server and build tool. It's much faster than older tools like Create React App."*

### React Router (react-router-dom, v7)
- **What it is:** A library for **moving between pages** in a React app without reloading the website.
- **What it does in Cardfile:** It maps URLs to pages: `/dashboard`, `/contacts`, `/contacts/:id`, `/lists`, `/followups`, `/import`, `/trash`, `/admin`.
  - **Protected routes:** if you're not logged in, you're sent to Sign in.
  - **Admin route:** only an admin can open `/admin`.
- **Why we used it:** A real app has many pages. React Router makes them feel instant and lets us protect pages.
- 💬 *"React Router handles navigation between pages, route parameters like the contact ID, and protected routes."*

### Axios
- **What it is:** A library to **send requests from the browser to the server** and get answers back.
- **What it does in Cardfile:** All API calls go through one Axios setup in `client/src/api/client.js`.
  - A **request interceptor** adds the login token (JWT) to every request automatically.
  - A **response interceptor** turns server errors into simple messages. If the token has expired (401), it logs the user out.
- **Why we used it:** It's simpler than the built-in `fetch`. JSON is handled automatically, and interceptors let us write the token and error logic **once** instead of on every page.
- 💬 *"Axios is our HTTP client. Its interceptors attach the JWT and handle errors in one place."*

### Tailwind CSS (v4)
- **What it is:** A CSS framework of small ready-made classes, like `p-4` (padding), `text-sm` and `rounded-lg`, written directly in the HTML/JSX.
- **What it does in Cardfile:** All styling: the sidebar, cards, buttons, animated background, and the layout for mobile and desktop.
- **Why we used it:** Fast to build with, consistent design, responsive with prefixes like `lg:`, and unused styles are removed, so the CSS file is small.
- 💬 *"Tailwind is a utility-first CSS framework. It made our design fast to build and responsive."*

### Lucide icons (lucide-react)
- **What it is:** A free library of clean, simple icons as React components.
- **What it does in Cardfile:** The icons in the sidebar (Dashboard, Contacts, Lists…), the buttons, and the dashboard cards.
- **Why we used it:** Lightweight, all icons share the same style, and they're easy to use, like `<Trash2 />`.
- 💬 *"Lucide gives us consistent, lightweight icons as React components."*

### EJS (Embedded JavaScript templates)
- **What it is:** A template engine. You write HTML with small pieces of JavaScript inside, and the **server** fills in the data before sending the page.
- **What it does in Cardfile:** The public **home page** (`views/home.ejs`), which shows the features and links to the app.
- **Why we used it:** It shows **SSR (server-side rendering)**: the page arrives already complete, which is fast and good for search engines. It's also part of the syllabus. The main app uses React, which is **CSR (client-side rendering)**, so the project shows both.
- 💬 *"EJS renders our home page on the server (SSR), while React renders the app in the browser (CSR)."*

---

## 2. Back end (the server)

### Node.js
- **What it is:** Lets JavaScript run **outside the browser**, on a server.
- **What it does in Cardfile:** Runs our whole back end (`src/server.js`).
- **Why we used it:**
  - Same language (JavaScript) for front end and back end.
  - It's **non-blocking:** while one request waits for the database, it serves other users.
  - Huge package library (npm).
- 💬 *"Node.js runs JavaScript on the server. It's event-driven and non-blocking, so it handles many requests at once."*

### Express.js (v5)
- **What it is:** A small, popular web framework for Node.js for creating **routes** (URLs) and **middleware**.
- **What it does in Cardfile:** All **30 API endpoints**, such as `POST /api/contacts` and `GET /api/followups`, plus the middleware chain: security → login check → validation → controller → error handler.
- **Why we used it:** Simple, flexible, and the most used Node framework. Express 5 also catches errors from `async` functions automatically.
- 💬 *"Express gives us routing and middleware to build our REST API."*

### REST API
- **What it is:** A way of designing the API: each URL is a **resource** (like contacts), and the **HTTP method** says the action: GET reads, POST creates, PUT/PATCH updates, DELETE removes. The data is sent as JSON.
- **What it does in Cardfile:** The React app and Postman both talk to the server this way.
- **Why we used it:** It's the standard. Any front end, even a future mobile app, can use the same API.
- 💬 *"Our API is RESTful: resources as URLs, actions as HTTP methods, and data as JSON."*

---

## 3. Database

### MongoDB
- **What it is:** A **NoSQL database** that stores data as **documents**, which look like JSON, inside **collections** instead of tables.
- **What it does in Cardfile:** Stores 4 collections: **users, contacts, interactions, contactlists**.
- **Why we used it:**
  - Contacts have optional fields and arrays (tags, lists), which fit documents naturally.
  - Data looks like JavaScript objects.
  - Powerful **aggregation** for the dashboard.
- 💬 *"MongoDB is a document database. Our data, like contacts with tags and lists, fits documents naturally."*

### MongoDB Atlas
- **What it is:** MongoDB hosted **on the cloud** by the MongoDB company. It has a free tier.
- **What it does in Cardfile:** Our real database lives there (`crm-dev`). You can open it and see the saved contacts.
- **Why we used it:** Nothing to install, reachable from anywhere, automatic backups, and works with Render for deployment.
- 💬 *"Atlas is cloud-hosted MongoDB, so our data is online and ready for deployment."*

### Mongoose
- **What it is:** A library that connects Node.js to MongoDB and adds **schemas** (rules for the data).
- **What it does in Cardfile:**
  - **Models:** `User`, `Contact`, `Interaction`, `ContactList`
  - **Validation:** required fields, max length, phone format
  - **Indexes:** fast search, and unique email/phone per user
  - **populate():** shows list names instead of IDs
  - **Middleware:** tags are cleaned before saving, and interactions are deleted along with their contact
  - **Virtual:** `fullName`
- **Why we used it:** MongoDB itself doesn't force a structure. Mongoose keeps data **consistent** and makes queries easier to write.
- 💬 *"Mongoose is an ODM. It gives schemas, validation, indexes and relationships on top of MongoDB."*

---

## 4. Login and security

### JWT (jsonwebtoken)
- **What it is:** **JSON Web Token**, a signed digital pass the server gives after login. It has 3 parts: header, payload and signature.
- **What it does in Cardfile:** After login the server gives a token (valid **1 day**) containing the user's ID and role. The browser sends it with every request, and the `protect` middleware checks it.
- **Why we used it:** The server doesn't need to remember sessions (**stateless**), which is simple and works well with React and with many servers.
- ⚠️ JWT is **signed, not encrypted**, so we never put the password in it.
- 💬 *"JWT is a signed token for stateless authentication. We send it in the Authorization header."*

### bcrypt (bcryptjs)
- **What it is:** A library to **hash** passwords. A hash is a one-way scrambled form that can't be turned back.
- **What it does in Cardfile:** At signup it hashes the password with **10 salt rounds** before saving. At login it compares the typed password with the hash.
- **Why we used it:** Even if someone steals the database, they can't read the passwords. The **salt** makes the same password produce a different hash each time.
- 💬 *"bcrypt hashes passwords with a salt, so we never store plain passwords."*

### Role-based access (RBAC)
- **What it is:** Different users get different permissions.
- **What it does in Cardfile:** Two roles, **user** and **admin**. Only an admin can view all users and change roles (`authorize('admin')`). A new account is always `user`.
- **Why we used it:** Some actions must be limited to trusted people.
- 💬 *"Authentication checks who you are; authorization (RBAC) checks what you're allowed to do."*

### Helmet
- **What it is:** Express middleware that adds **security headers** to every response.
- **What it does in Cardfile:** One line in `app.js` protects against some common browser attacks, like clickjacking and MIME sniffing.
- **Why we used it:** Easy, standard protection.
- 💬 *"Helmet sets secure HTTP headers."*

### CORS
- **What it is:** **Cross-Origin Resource Sharing**, a browser rule about which websites may call our API.
- **What it does in Cardfile:** Only our React app's address (`CLIENT_URL`) is allowed.
- **Why we used it:** The React app and the API can run on different addresses (Vercel and Render). CORS allows ours and blocks others from calling it through a browser.
- 💬 *"CORS allows only our front end's origin to call the API from a browser."*

### express-rate-limit
- **What it is:** Limits how many requests one user (IP address) can make in a time window.
- **What it does in Cardfile:** Login/register: **30 requests per 15 minutes**. Whole API: **300 per minute**. More than that gets **429 Too Many Requests**.
- **Why we used it:** Stops password guessing (brute force) and request floods.
- 💬 *"Rate limiting protects login from brute-force attacks."*

---

## 5. Checking user input

### express-validator
- **What it is:** Middleware that checks and cleans request data before it's used.
- **What it does in Cardfile:**
  - Signup password needs 8+ characters, an uppercase letter, a lowercase letter and a number.
  - Email must be valid, and the first name is required.
  - Page limit is at most 100.
  - Wrong data gets **422** with a message for each field.
- **Why we used it:** **Never trust user input.** Bad data stops at the door, before it reaches the database.
- 💬 *"express-validator validates and sanitizes input and returns 422 with field-level errors."*

### validator
- **What it is:** A library of ready-made checks for strings (is it an email? a phone number?). express-validator is built on it.
- **What it does in Cardfile:** Checks each row during **CSV import**, where express-validator can't be used because the rows come from a file, not a form.
- **Why we used it:** The same reliable checks for file data.
- 💬 *"We use validator to check each CSV row."*

---

## 6. Files and photos

### Multer
- **What it is:** Express middleware for **receiving uploaded files** (`multipart/form-data`).
- **What it does in Cardfile:**
  - **CSV import:** only `.csv`, up to **2 MB**.
  - **Contact photo:** only JPG/PNG/WEBP, up to **2 MB**.
  - Files are kept **in memory**, not saved on the server disk.
  - Wrong type gets **415**; too big gets **413**.
- **Why we used it:** Express can't read uploaded files by itself.
- 💬 *"Multer receives uploaded files and checks their type and size."*

### Cloudinary
- **What it is:** A **cloud service that stores images** and gives each one a public link.
- **What it does in Cardfile:** Contact photos are sent from Multer to Cloudinary (folder `crm/contacts`). We save only the **photo URL** in MongoDB.
- **Why we used it:** Hosting services like Render can **erase local files** on every redeploy. Cloud storage keeps photos safe, and the database stays small.
- 💬 *"Multer receives the file, Cloudinary stores it, and MongoDB stores only its URL."*

---

## 7. CSV import and export

### csv-parse
- **What it is:** A library that reads CSV text and turns each row into a JavaScript object.
- **What it does in Cardfile:** Reads imported files. It understands different headings like "First Name", "Mobile" or "Job Title". Each row is checked: **good rows are saved and bad rows are reported** with line numbers.
- **Why we used it:** Reliable CSV reading, including quotes, commas inside values and Excel's hidden characters.
- 💬 *"csv-parse converts CSV rows into objects so we can validate and save them."*

### @json2csv/node
- **What it is:** A library that turns JavaScript objects **into CSV**, and can work as a **stream**.
- **What it does in Cardfile:** **Export** downloads the filtered contacts as a CSV file. Data flows **row by row** from MongoDB to the user.
- **Why we used it:** Streaming means even thousands of contacts don't fill the server's memory.
- 💬 *"json2csv streams contacts as CSV, so export uses little memory."*

---

## 8. Speed (caching)

### Redis / in-memory cache
- **What it is:** **Redis** is a very fast in-memory data store, often used as a cache. A cache keeps a ready answer so it doesn't have to be calculated again.
- **What it does in Cardfile:** The **dashboard summary** is cached for **60 seconds** (the **cache-aside** pattern).
  - If `REDIS_URL` is set, Redis is used; otherwise a simple memory cache inside the app.
  - When the user's data changes, their cache is **cleared**.
  - The response header `X-Cache: HIT/MISS` shows it working.
- **Why we used it:** Dashboard calculations (aggregation) are the heaviest queries, so caching makes repeat visits faster.
- ⚠️ Say honestly: *"The code supports Redis; currently it runs with the in-memory cache."*
- 💬 *"We use cache-aside caching for the dashboard: Redis if available, otherwise in-memory."*

---

## 9. Logs and settings

### Winston
- **What it is:** A **logging** library: the app's diary.
- **What it does in Cardfile:** Writes errors and important events to the screen and to files in the `logs` folder, with levels like error, warn and info.
- **Why we used it:** When something breaks, logs show what happened and when. It's better than `console.log`.
- 💬 *"Winston gives structured logs with levels, saved to files."*

### Morgan
- **What it is:** Middleware that logs **every HTTP request**: method, URL, status and time taken.
- **What it does in Cardfile:** Logs lines like `GET /api/contacts 200 12ms` through Winston.
- **Why we used it:** To see traffic and slow or failing requests.
- 💬 *"Morgan logs every request and sends it to Winston."*

### dotenv
- **What it is:** Loads secret settings from a `.env` file into the app.
- **What it does in Cardfile:** Holds the Atlas link, the JWT secret and the Cloudinary keys, which **are not uploaded to GitHub**. `.env.example` shows which settings are needed, without real values.
- **Why we used it:** Secrets must never be written in the code.
- 💬 *"dotenv keeps secrets and settings outside the code."*

### EventEmitter (built into Node.js)
- **What it is:** Node's built-in way to send an **event** ("something happened") that other code can listen to.
- **What it does in Cardfile:** When a contact is created, deleted or imported, an event is sent. Listeners **write it to `activity.log`** and **clear the dashboard cache**.
- **Why we used it:** The contact code doesn't need to know about logs or the cache; each part stays separate. This is called **loose coupling**.
- 💬 *"Services emit events; listeners log the activity and clear the cache."*

---

## 10. Testing and code quality

### node:test + Supertest + mongodb-memory-server
- **What they are:**
  - **node:test:** Node's built-in testing tool.
  - **Supertest:** sends fake HTTP requests to our API in tests.
  - **mongodb-memory-server:** a temporary MongoDB that runs in memory just for tests.
- **What they do in Cardfile:** **32 automated tests, all passing** (`npm test`). Examples:
  - Wrong password → 401
  - Duplicate email → 409
  - Another user's contact → 404
  - Normal user opening the admin API → 403
- **Why we used them:** Tests prove the API works and catch mistakes when code changes. The in-memory database means tests **never touch our real data**.
- 💬 *"We have 32 automated API tests with Supertest on an in-memory MongoDB."*

### Postman
- **What it is:** An app to send API requests by hand and see the responses.
- **What it does in Cardfile:** A collection of **37 ready requests** covering the whole API (`postman/CRM.postman_collection.json`).
- **Why we used it:** For manual testing and to show the API working.
- 💬 *"Postman is for manual API testing; our collection covers all endpoints."*

### ESLint
- **What it is:** A tool that checks code for mistakes and bad style **without running it**.
- **What it does in Cardfile:** `npm run lint` checks the back end and the React code, including React hook rules.
- **Why we used it:** Clean, consistent code across 4 team members, with bugs caught early.
- 💬 *"ESLint keeps our code consistent and catches errors early."*

---

## 11. Cloud deployment and CI

⚠️ **Be honest:** these files are written and ready, but the app is **not deployed yet**. If you deploy before the viva, update this.

### GitHub Actions (CI)
- **What it is:** GitHub's automation that runs checks **every time code is pushed**.
- **What it does in Cardfile:** `.github/workflows/ci.yml` runs ESLint and the 32 tests, and builds the React app. This is why you get "Run failed" emails while files are still empty.
- **Why we used it:** **Continuous Integration:** broken code is noticed immediately.
- 💬 *"GitHub Actions runs lint, tests and builds on every push."*

### Render and Vercel
- **What they are:** Cloud hosting services with free plans.
- **What they'd do in Cardfile:**
  - **Render** hosts the back end (`render.yaml` is ready).
  - **Vercel** hosts the React front end (`client/vercel.json` is ready).
  - **MongoDB Atlas** stays the database.
- **Why we chose them:** Free, easy, and they connect to GitHub, so they redeploy automatically on push.
- 💬 *"The front end goes to Vercel, the back end to Render, and the database stays on Atlas."*

---

## 12. Architecture words you should know

| Word | Simple meaning | In Cardfile |
|---|---|---|
| **Middleware** | A function that runs between request and response | `protect`, `validate`, `upload`, error handler |
| **Layered architecture** | Each layer has one job | Route → Controller → Service → Repository → Model |
| **Controller** | Reads the request, sends the response | `contact.controller.js` |
| **Service** | Business rules | Duplicate check in `contact.service.js` |
| **Repository** | Talks to the database | `contact.repository.js` |
| **Index** | Like a book index: makes search fast | `userId + email` unique index |
| **Aggregation** | Calculating summaries inside MongoDB | Dashboard totals and chart |
| **Soft delete** | Mark as deleted instead of removing | Trash (`isDeleted: true`) |
| **Pagination** | Show data page by page | 10 per page, max 100 |
| **Debounce** | Wait until typing stops | Search waits 350 ms |
| **Stream** | Send data in small pieces | CSV export |
| **SSR / CSR** | Page made on the server / in the browser | EJS home page / React app |

---

## 13. "Why not something else?" questions

| Question | Answer |
|---|---|
| Why not SQL (MySQL)? | Contacts have optional fields and arrays, and documents fit that better. MongoDB is also part of our syllabus. SQL could work too. |
| Why not plain HTML/JS (like CE-1)? | React's components and state make a big app easier to build and maintain. |
| Why not sessions instead of JWT? | JWT is stateless: the server stores nothing, which works well with a separate React app. |
| Why not save photos in MongoDB? | Images are big. Cloud storage is cheaper and faster; we store only the URL. |
| Why not save photos on the server disk? | Free hosting can erase the disk on redeploy. |
| Why Axios and not fetch? | Interceptors: the token and error handling are written once for all requests. |
| Why Vite and not Create React App? | Vite is much faster, and Create React App is no longer recommended. |
