# PYQ Platform TODO

## Project Structure & Data Files
- [x] Create `/data` folder structure with JSON placeholder files (2021.json, 2022.json, 2023.json, 2024.json, 2025.json, syllabus.json)
- [x] Create `/public/formulas` folder for formula images
- [x] Create sample data structure documentation for user reference

## Pages & Routes
- [x] Home page (year selector) - `/` route
- [x] Year-wise questions listing page - `/[year]` route with accordion Q&A
- [x] Detailed question analysis page - `/[year]/[qid]` route showing chapter, formula, cross-year repeats
- [x] All formulas page - `/formulas/[year]` route

## Core Features
- [ ] Year-wise navigation with clean UI
- [ ] Question-answer accordion (click to reveal)
- [ ] Detailed analysis page showing:
  - Chapter/topic information
  - Formula used
  - Cross-year repetition tracking (2021-2025)
  - Links to same concept in other years
- [ ] Formulas section for each year
- [ ] Mobile-responsive design
- [ ] Dark mode support

## Styling & Design
- [ ] Set up Tailwind CSS configuration
- [ ] Create consistent color palette and typography
- [ ] Implement responsive layout
- [ ] Add dark mode theme support

## Deployment
- [ ] Prepare GitHub repository
- [ ] Set up Vercel deployment configuration
- [ ] Document deployment instructions for user
