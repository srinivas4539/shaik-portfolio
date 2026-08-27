---
name: portfolio-maintenance
description: Guide for maintaining and expanding the Shaik Mahaboobunnisa Begum portfolio website (adding projects, certifications, or editing contact details).
risk: low
source: workspace
---

# Portfolio Maintenance Skill

This skill outlines the step-by-step procedures for updating, adding, or modifying content on the Shaik Mahaboobunnisa Begum portfolio website.

## Updates & Procedures

### 1. Adding a New Project Card

To add a new project to the portfolio:
1. Open [index.html](file:///C:/Users/bcdev/.gemini/antigravity/scratch/shaik_portfolio/index.html) and locate the `<div class="projects-grid">` section.
2. Insert a new project card markup:
   ```html
   <div class="project-card reveal">
       <div class="project-image-placeholder">
           <i class="fas fa-folder-open project-bg-icon"></i>
           <div class="project-badge">Category Tag</div>
       </div>
       <div class="project-details">
           <div class="project-header">
               <span class="project-date">Date/Semester</span>
               <h3 class="project-title">Project Name</h3>
           </div>
           <p class="project-description">
               Brief project description summarizing goals, challenges, and results.
           </p>
           <div class="project-tech">
               <span>Technology 1</span>
               <span>Technology 2</span>
           </div>
           <div class="project-links">
               <button class="btn btn-card-primary project-modal-trigger" data-project="project-slug">
                   <i class="fas fa-info-circle"></i> Details
               </button>
           </div>
       </div>
   </div>
   ```
3. Scroll to the bottom of `index.html` inside the `<div id="projectModal">` section.
4. Add the detailed overlay content matching `data-project="project-slug"`:
   ```html
   <div id="project-slug-content" class="modal-project-details hidden">
       <h2>Project Name</h2>
       <div class="modal-subtitle">Category • Duration</div>
       <div class="modal-body">
           <h3>Overview</h3>
           <p>Detailed explanation of the project.</p>
           <div class="component-block">
               <h4>Key Details:</h4>
               <ul>
                   <li><strong>Detail 1:</strong> Description</li>
                   <li><strong>Detail 2:</strong> Description</li>
               </ul>
           </div>
       </div>
   </div>
   ```
5. Open [script.js](file:///C:/Users/bcdev/.gemini/antigravity/scratch/shaik_portfolio/script.js) and locate the Project Modals block. Update the trigger check:
   ```javascript
   // Hide all contents first
   lineFollowerContent.classList.add('hidden');
   communityServiceContent.classList.add('hidden');
   newProjectContent.classList.add('hidden'); // Add line

   // Show requested project content
   if (targetProject === 'line-follower') {
       lineFollowerContent.classList.remove('hidden');
   } else if (targetProject === 'community-service') {
       communityServiceContent.classList.remove('hidden');
   } else if (targetProject === 'project-slug') { // Add condition
       newProjectContent.classList.remove('hidden');
   }
   ```
6. Open [resume.html](file:///C:/Users/bcdev/.gemini/antigravity/scratch/shaik_portfolio/resume.html) and add a summarized version of the project under the **Projects** section.

### 2. Updating Contact Information

If phone, email, or address details change, the values must be updated in two locations to remain consistent:
1. **Portfolio Page**: Update details inside the `<div class="contact-details-list">` section in `index.html`.
2. **Resume Page**: Update details inside the `<div class="contact-info">` section in `resume.html`.

### 3. Adding Certifications or Workshops

- To add a workshop: Edit the `<ul>` list inside the `.workshops-card` container in `index.html` and the corresponding `.bullet-list` in `resume.html`.
- To add a certification: Edit the `<ul>` list inside the `.certifications-card` container in `index.html` and the corresponding `.bullet-list` in `resume.html`.
