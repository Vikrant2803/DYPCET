# TODO: Restructure App to True Multi-Page Website

## Plan Overview
Restructure the React app to make it a true multi-page website by moving components from the home route to their respective routes, so each tab leads to a dedicated page.

## Steps
1. **Update App.js**: Restructure routes - Home route only shows Hero, move About to /about, Courses and related components (CustomTable, CustomList, CustomButtonGroup) to /courses, remove Breadcrumbs from home, move the college image inside home route.
2. **Test Navigation**: Run the app and verify that each tab navigates to its own page without scrolling sections.

## Progress
- [x] Update App.js with new route structure
- [x] Test navigation and ensure pages load correctly
