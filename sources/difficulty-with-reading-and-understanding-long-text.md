To address the student's difficulty with long texts and the specific logical demands of the **Scio OSP (General Academic Prerequisites)** test, build a tool that mimics the exact scoring and task types found in the sources, such as **identifying inconsistent sentences** and **analyzing long comparative texts** to help the student train these types of excercises and track their progress with statistics.

Create a web app using React or HTML/Tailwind/TS designed to train students for the Scio OSP Verbal section.

The app must focus on "Long Text Reading & Logic" and include the following features:

1. **Test Environment Mechanics**:
   - **Scoring System**: Implement the OSP rule where a correct answer = +1 point and an incorrect answer = -0.33 points.
   - **Strict Timer**: Include a countdown timer for each passage. Set a benchmark of roughly 60-90 seconds per task to simulate the 35-minute limit for the 33-task verbal section.
   - **WPM Tracker**: Display the user's reading speed (Words Per Minute) after they finish a passage.

2. **Specific Task Modules (Based on OSP Format)**:
   - **"Inconsistent Part" Mode**: Present a paragraph and ask the user to click the one sentence that does not fit the overall meaning (e.g., the contradiction in the e-book market task or the organ transplant research task).
   - **"Comparative Analysis" Mode**: Present two related texts (like the Jordan Peterson university invitation texts) and ask questions about the authors' shared views or likely reactions.
   - **"Logical Implication" Mode**: Present a medium-length text (like the history of music or Landštejn castle) and ask which claim "follows" (vyplývá) from the text.

3. **User Interface (UI)**:
   - Use a clean, distraction-free "Reader View."
   - Highlight the text currently being read to help the student maintain focus.
   - Include a "Skip" button to help the student practice avoiding the -1/3 point penalty when unsure.

4. **Data Content**:
   - Populate the app with three sample modules using content from the provided sources:
     - Module 1: The "History of Music" text (3 questions).
     - Module 2: The "Jordan Peterson" comparison (3 questions).
     - Module 3: Identifying the inconsistent sentence in the "Fossil Industry" text.

### Why this addresses the student's problems:

- **Penalty Simulation**: By including the **-1/3 point penalty**, the app trains the student to make strategic decisions about when a text is too long or confusing to solve, which the sources show they are already attempting to do (e.g., skipping Task 31).
- **Focus on Inconsistencies**: The app specifically targets Tasks 10–15, which the student identified as difficult because they require finding the **single part of a text that is not in accord with the rest**.
- **Speed vs. Accuracy**: By tracking **Words Per Minute** alongside the score, the student can see if their speed is increasing without sacrificing the "comprehension" needed for tasks like the Landštejn history or the "Příběh lidského těla" (Story of the Human Body) excerpts.
- **Comparative Practice**: It forces the student to synthesize information from **two different texts** (Task 30-33), which is historically one of the most text-heavy and time-consuming parts of the exam.
