# Travel Unbounded

A responsive travel company website built with Next.js App Router, MongoDB Atlas, and a server-side enquiry API.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- MongoDB Atlas + MongoDB Node.js driver
- CSS Modules / global CSS
- `react-phone-number-input` for international phone input
- Vercel-ready deployment

## Features

- Responsive Home page with hero section
- India and International destination cards
- About page with company story, offices, and values
- Enquiry form with client-side validation
- Server-side validation in `POST /api/enquiry`
- MongoDB persistence with `createdAt` timestamp
- Success and error UI states
- Basic SEO metadata
- Optional `GET /api/enquiry` endpoint for checking saved enquiries

## Setup

1. Install Node.js.
2. Extract this project.
3. Run:

```bash
npm install
```

4. Create `.env.local` from `.env.example`.
5. Put your MongoDB Atlas connection string in `MONGODB_URI`.
6. Set `MONGODB_DB=travel_unbounded`.
7. Start the development server:

```bash
npm run dev
```

Open http://localhost:3000.

## MongoDB Atlas

Create a free MongoDB Atlas cluster, database user, and IP/network access rule. Do not commit `.env.local`.

## Deployment

Import the repository into Vercel and add these environment variables in the Vercel project settings:

- `MONGODB_URI`
- `MONGODB_DB`

Then deploy.

## API

### POST /api/enquiry

Accepts:

- fullName
- countryCode
- phone
- email
- travelDate
- people
- hotelCategory
- children

The API validates the payload, rejects past dates, and inserts the enquiry into MongoDB.

### GET /api/enquiry

Returns recent enquiries. For a production application, protect this endpoint with authentication before exposing it publicly.

## Assumptions

- Destination packages and prices are intentionally dummy/static data as permitted by the assignment.
- Destination imagery uses remote Unsplash image URLs for demonstration.
- The confirmation is shown in the UI after successful database persistence; no email service is included because it is not required.
- Authentication/admin authorization is skipped because `/admin` is optional.
