# Daily Notes Management System

## Project Overview

A mobile application for creating, viewing, updating, and deleting daily notes, developed as part of the Galzey Training Group 02 project.

## Technologies

- React Native CLI
- React Navigation
- Axios
- ASP.NET Core Web API
- Oracle Database
- PL/SQL

## Team Responsibilities

| Member | Responsibility | Branch |
|---|---|---|
| Rand | Add Note, Edit Note, Validation and Error Handling | rand-screens |
| Shahd | Notes List and Note Details | shahd-screens |
| Aya | React Navigation and API Integration | aya-integration |
| Reem | ASP.NET Core Web API | reem-api |
| Alaa | Oracle Database and PL/SQL Package | alaa-database |

## Current Implementation

- Add Note Screen
- Edit Note Screen
- Required field validation
- Input length validation
- Active and Completed status selection
- Success and error messages
- Loading indicators
- Local testing on a physical Android device

## Getting Started

Prerequisites:

- Node.js
- Git
- JDK
- Android SDK
- Android device or emulator

Clone the repository:

```bash
git clone https://github.com/rrandalsharif-cloud/DailyNotes-Mobile-App.git
cd DailyNotes-Mobile-App
npm ci
```

Run the Android application:

```bash
npm run android
```

## Screen Integration

Screen files:

- `src/screens/AddNoteScreen.js`
- `src/screens/EditNoteScreen.js`

### Add Note Screen

Accepts the following props:

- `navigation`
- `onSave`

The `onSave` callback receives:

```javascript
{
  title,
  content,
  category,
  status
}
```

### Edit Note Screen

Accepts the following props:

- `navigation`
- `route`
- `note`
- `onUpdate`

The `onUpdate` callback receives the note ID and updated data:

```javascript
onUpdate(noteId, {
  title,
  content,
  category,
  status
});
```

Both callbacks should return promises and reject when an API operation fails.

## Validation Rules

| Field | Required | Maximum Length |
|---|---|---|
| Title | Yes | 150 |
| Content | Yes | 1000 |
| Category | No | 50 |
| Status | Yes | 20 |

Supported statuses: Active and Completed.

## Collaboration Rules

- Work on your assigned branch.
- Use pull requests to merge completed work.
- Do not commit passwords, database credentials, or local environment files.
- Do not upload node_modules or generated build files.

## Development Status

The Add Note and Edit Note screens have been implemented and tested locally.

The current App.tsx contains temporary navigation and in-memory test data. It must be replaced with the final React Navigation and API integration.

Full backend integration and end-to-end CRUD testing are pending.
