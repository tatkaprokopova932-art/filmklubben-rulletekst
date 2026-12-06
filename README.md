# Filmklubben Rulletekst

## About the project

Filmklubben Rulletekst is a responsive website for a film club, developed as an exam project at Gokstad Akademiet.

The website allows visitors to discover upcoming film nights, read film reviews and articles, and register for film events.

Payload CMS allows administrators to manage website content without changing the source code.

## Features

### Frontend

- Responsive dark cinematic design.
- Dynamic homepage with configurable content blocks.
- Upcoming film night banner.
- Article overview and individual article pages.
- Film review overview and individual review pages.
- Film information and dice ratings from 1 to 6.
- Author information, profile pictures and publication dates.
- Film night registration form with name, email and age.
- Registration confirmation and duplicate registration prevention.
- Pagination for articles and reviews.
- Shared header, navigation and footer.

### Content management

The Payload CMS administration panel includes the following collections:

- Users
- Media
- Articles
- Reviews
- Film Nights
- Registrations

The Home Page global allows administrators to add, remove, configure and reorder homepage content blocks.

## Technologies

- Next.js 16.4.6
- React 19.3.1
- TypeScript 7.0.2
- Payload CMS 3.92.0
- PostgreSQL 18
- Docker
- CSS
- Git and GitHub

## Getting started

### 1. Requirements

Make sure the following software is installed:

- Node.js 24.22.1 or newer
- npm
- Docker Desktop, or Docker Engine with Docker Compose on Linux

Make sure Docker is running before starting the project.

### 2. Open the project

Extract the submitted ZIP archive and open the project folder in a terminal or Visual Studio Code.

### 3. Configure environment variables

Create a `.env` file by copying `.env.example`:

```bash
cp .env.example .env
```

Fill in the environment variables in the `.env` file.

Example configuration for local development:

```env
PAYLOAD_SECRET=replace-with-a-long-random-secret
POSTGRES_USER=filmklubben
POSTGRES_PASSWORD=replace-with-your-password
POSTGRES_DB=filmklubben_exam

DATABASE_URL=postgres://${POSTGRES_USER}:${POSTGRES_PASSWORD}@localhost:5432/${POSTGRES_DB}
```

Replace the example secret and password with your own values. Use a URL-safe password for this connection string.

Do not change the DATABASE_URL structure for local development.

The `.env` file contains sensitive information and should not be committed to GitHub.

### 4. Install dependencies

```bash
npm ci
```

### 5. Start PostgreSQL

```bash
docker compose up -d
```

This starts the PostgreSQL database container.

Check that the container is running:

```bash
docker compose ps
```

Wait until PostgreSQL is ready before continuing.

### 6. Run database migrations

```bash
npm run migrate
```

This creates the required database structure using the existing migration files.

### 7. Start the development server

```bash
npm run dev
```

Open the following addresses in your browser:

- Website: http://localhost:3000
- Admin panel: http://localhost:3000/admin

If port 3000 is already in use, check the terminal for the correct address.

## First-time CMS setup

The project is submitted without the development database and uploaded media files.

When starting with a new database:

1. Open the Payload CMS admin panel.
2. Create the first administrator account.
3. Create users and upload images to the Media collection.
4. Create articles, reviews and film nights.
5. Open the Home Page global.
6. Add and configure the desired homepage blocks.
7. Save the changes.

The frontend displays content dynamically from Payload CMS.

## Production build

To check and build the application for production, run:

```bash
npx tsc --noEmit
npm run build
```

Start the production server:

```bash
npm run start
```

The PostgreSQL container must remain running.

## Stop the application

Stop the Next.js server by pressing `Ctrl + C` in the terminal.

To stop the database container:

```bash
docker compose down
```

The database data is preserved in the Docker volume.

## Testing

The following functionality was tested during development:

- Desktop and mobile layouts.
- Navigation between pages.
- Article and review detail pages.
- Film night detail pages.
- Successful event registration.
- Duplicate registration prevention for the same event.
- Registration with the same email address for different events.
- Homepage content management through Payload CMS.
- TypeScript validation.
- Production build.

## Project structure

```text
src/
  app/
    (frontend)/
    (payload)/
  collections/
  components/
  migrations/
  payload.config.ts

public/
compose.yaml
.env.example
package.json
README.md
```

## Credits

The project is based on the Payload CMS + Docker starter project, version 1.1.0, provided for the course.

Starter repository:
https://github.com/gloer/new-payload-starter

Developed by Tetiana Prokopova as an exam project at Gokstad Akademiet.