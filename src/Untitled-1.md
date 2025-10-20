React Beginner Test Task: Simple To-Do List with Filters 📝
This task will require you to use useState, useEffect, useReducer (optional but a great challenge!), and practice passing props and handling events.

Task Requirements
Core Functionality: Create a component that allows a user to:

Add a new to-do item (with text).

Mark a to-do item as completed/uncompleted.

Delete a to-do item.

Data Persistence (Using useEffect):

The list of to-do items should be saved to and loaded from localStorage using the useEffect hook.

When the component first mounts, it should load the list.

Whenever the list changes (add, toggle, delete), it should save the updated list.

State Management:


The list of to-do items (objects containing id, text, and isCompleted) should be managed using a state hook. Try to use useReducer instead of just useState for a more challenging and scalable approach, but useState is perfectly fine if you prefer.
Filtering:

Add buttons or a dropdown to filter the displayed to-do items. The filters should include:

All (shows all items)

Active (shows only uncompleted items)

Completed (shows only completed items)