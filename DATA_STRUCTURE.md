# PYQ Platform Data Structure Guide

## Overview

This document explains the JSON file structure you need to use when adding your question data to the platform. All data files are located in the `/data` folder.

## File Structure

```
/data
  ├── 2021.json      ← Questions from 2021
  ├── 2022.json      ← Questions from 2022
  ├── 2023.json      ← Questions from 2023
  ├── 2024.json      ← Questions from 2024
  ├── 2025.json      ← Questions from 2025
  └── syllabus.json  ← Chapter and topic definitions
```

## syllabus.json Structure

This file defines all chapters and topics for your exam. Edit this first to match your syllabus.

```json
{
  "chapters": [
    {
      "id": "ch1",
      "name": "Chapter 1: Mechanics",
      "topics": [
        {
          "id": "topic1",
          "name": "Newton's Laws"
        },
        {
          "id": "topic2",
          "name": "Work and Energy"
        }
      ]
    },
    {
      "id": "ch2",
      "name": "Chapter 2: Thermodynamics",
      "topics": [
        {
          "id": "topic3",
          "name": "First Law"
        }
      ]
    }
  ]
}
```

## Year JSON Files (2021.json, 2022.json, etc.)

Each year file contains all questions from that exam year.

```json
{
  "year": 2024,
  "questions": [
    {
      "id": "q1",
      "questionNumber": 1,
      "question": "What is the SI unit of force?",
      "answer": "Newton (N)",
      "chapter": "ch1",
      "topic": "topic1",
      "formula": "F = ma",
      "difficulty": "easy",
      "repeatedIn": [
        {
          "year": 2023,
          "questionId": "q5"
        },
        {
          "year": 2022,
          "questionId": "q12"
        }
      ]
    },
    {
      "id": "q2",
      "questionNumber": 2,
      "question": "Next question...",
      "answer": "Answer...",
      "chapter": "ch2",
      "topic": "topic3",
      "formula": "Q = mcΔT",
      "difficulty": "medium",
      "repeatedIn": []
    }
  ]
}
```

## Field Descriptions

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier for the question (e.g., "q1", "q2") |
| `questionNumber` | number | The question number as it appears in the exam |
| `question` | string | The full question text |
| `answer` | string | The answer or solution |
| `chapter` | string | Chapter ID from syllabus.json (e.g., "ch1") |
| `topic` | string | Topic ID from syllabus.json (e.g., "topic1") |
| `formula` | string | The key formula or concept used to solve this question |
| `difficulty` | string | Difficulty level: "easy", "medium", or "hard" |
| `repeatedIn` | array | List of other years where this concept was repeated |

## How to Add Your Data

1. **Edit syllabus.json first** - Define all chapters and topics
2. **For each year (2021-2025):**
   - Open the corresponding JSON file (e.g., 2024.json)
   - Replace the placeholder questions with your actual questions
   - Keep the structure exactly as shown above
   - Make sure `chapter` and `topic` IDs match those in syllabus.json

3. **Fill in the repeatedIn field** - After you've analyzed which concepts repeat across years, add the year and questionId

## Example: Complete 2024.json

```json
{
  "year": 2024,
  "questions": [
    {
      "id": "q1",
      "questionNumber": 1,
      "question": "A body is projected vertically upward with velocity 20 m/s. Find the maximum height reached.",
      "answer": "h = v²/2g = 400/(2×10) = 20 m",
      "chapter": "ch1",
      "topic": "topic1",
      "formula": "h = v²/2g",
      "difficulty": "easy",
      "repeatedIn": [
        {
          "year": 2023,
          "questionId": "q3"
        }
      ]
    },
    {
      "id": "q2",
      "questionNumber": 2,
      "question": "Calculate the heat required to raise temperature of 2 kg water by 10°C.",
      "answer": "Q = mcΔT = 2 × 4200 × 10 = 84000 J",
      "chapter": "ch2",
      "topic": "topic3",
      "formula": "Q = mcΔT",
      "difficulty": "medium",
      "repeatedIn": []
    }
  ]
}
```

## Tips for Data Entry

- Keep question text clear and complete
- Include the full solution/answer, not just the final result
- Use proper mathematical notation in formulas
- Be consistent with chapter and topic IDs across all years
- Update repeatedIn after analyzing all years together
- Use "easy", "medium", or "hard" for difficulty (lowercase)

## Images for Formulas

If you want to include formula images:
1. Place images in `/public/formulas/` folder
2. Name them clearly (e.g., `newtons-second-law.png`)
3. Reference them in the formula field or in the detailed page

## Next Steps

1. Update `syllabus.json` with your actual chapters and topics
2. Copy and paste your question data into each year's JSON file
3. The website will automatically:
   - Display questions by year
   - Show accordion Q&A interface
   - Link repeated concepts across years
   - Display formulas section
