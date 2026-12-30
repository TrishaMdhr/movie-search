# Movie Search App

A movie search web application built using HTML, CSS, and JavaScript. It allows users to search for movies and view information retrieved from the OMDb API.

## Live Demo

[View Live Demo](https://movie-search-azure-tau.vercel.app/)

## Features

- Search movies by title.
- Fetch movie information using the OMDb API.
- Display movie posters and details.
- Dynamically display search results.
- Handle API responses and errors.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- OMDb API
- Vercel Serverless Functions

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/TrishaMdhr/movie-search.git
   ```

2. Navigate to the project folder:

   ```bash
   cd movie-search
   ```

3. If the project uses the Vercel serverless function, configure your OMDb API key as an environment variable named `OMDB_API_KEY` in your Vercel project settings.

4. Run the project locally using Vercel CLI:

   ```bash
   npm install
   npx vercel dev
   ```

5. Open the local URL provided by Vercel.

## Purpose

This project was created to practise JavaScript, API integration, asynchronous programming, and dynamically displaying data on a webpage.

## API

Movie information is provided by the [OMDb API](https://www.omdbapi.com/).
