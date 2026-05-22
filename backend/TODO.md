# Task: Fix port not working in PasswordManager backend

## Steps to complete (from approved plan):
1. [ ] Create TODO.md with steps (current).
2. [x] Edit server.js: \n   - Make MongoDB connection async with proper await and error handling before app.listen().\n   - Fix / route query bug: change `Collection.find` to `collection.find`.\n   - Add `app.use(express.json())` middleware.\n   - Add basic error handling.
3. [ ] Test: Run `npm start`, check if server starts on port 3000 without crashing, test endpoint.
4. [ ] Verify MongoDB: Ensure service running, or handle connection error gracefully.
5. [ ] Complete task.

