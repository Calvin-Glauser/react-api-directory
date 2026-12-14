# Day 7 – API Directory App

The directory loads users from JSONPlaceholder and displays each person's name, email, and company. Search filters the current list by name as you type. The app reports loading, failed requests, and empty results.

Run `npm install` and then `npm run dev`. Loading the directory requires internet access.

## Reflection

1. Fetching is a side effect because it sends a request to a system outside React and completes asynchronously.
2. Loading feedback tells the user that the request is still in progress.
3. A visible error explains why the directory could not load.
4. Search results can be calculated during render from the current users and search query.
5. The trickiest implementation detail was distinguishing a failed request from a cancelled one. The cleanup aborts the request, and cancelled requests skip the state update.
