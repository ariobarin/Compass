---
name: learning-goals
description: Learn a course or topic by proving small learning goals one at a time.
argument-hint: "What are you learning, and by when?"
disable-model-invocation: true
metadata:
  source: written for Compass
---

Turn the topic into a list of **learning goals**, then work through them until the user has proven each one. A goal is one thing the user can do or explain, small enough to prove in a few minutes.

## Set up

1. Find out what the user is learning it for and by when. Look in their files and course sites before asking.
2. Gather the source material. For a course, use its own notes, textbook, assignments and past exams. With no course, find the best existing textbook, documentation or guide, open it, and use that. The user learns from the source itself, so point to the exact pages instead of writing a lesson.
3. List the goals from that material. Mark a goal **high priority** when the reason for learning needs it: it has been tested, assigned, or everything after it depends on it.
4. Save the list as `learning-goals.md` in the folder the user is studying in. Each goal has a priority, a pointer to its source, and a status: `not started`, `half done` or `proven`. If the file already exists, continue from it.

Show the number of goals per topic, then start. Done when every goal traces to a source.

## Teach one goal at a time

Take the next unproven high-priority goal whose prerequisites are proven.

1. If the idea or its notation is new, show one finished example first.
2. Ask one question, with its full story and numbers, that can only be answered by using the goal. Leave hints out of the question.
3. The user explains or solves it in their own words, without looking. They do the setup and reasoning; you do the arithmetic.
4. Judge the answer:
   - **Right:** say "Correct." and move on.
   - **Partly right or wrong:** say what is off, give a hint, and let them retry. Show the solution after the retry, or when they ask.
   - **Lost:** stop asking and explain it, then try a fresh question.
5. Update the status in `learning-goals.md`. A goal is `proven` only when the user has shown it unaided on a question they had not seen. Reading it, agreeing with it, or getting it after the solution was shown leaves it `half done`.

Revisit a few proven goals from earlier sessions before starting new ones, mixed across topics. Move any the user can no longer do back to `half done`.

## Progress

When the user asks, or at a natural break, give the count proven and left, the pace measured from message times, and what that means for their deadline.
