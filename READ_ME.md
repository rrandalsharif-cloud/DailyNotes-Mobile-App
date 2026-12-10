# Daily Notes Management Mobile Application

Galaxy Training - Group 02
Submission Date: December 9, 2026

## Project Overview
A mobile application for creating, viewing, updating,
and deleting daily notes.

## Technologies
- React Native CLI
- React Navigation
- Axios and FlatList
- ASP.NET Core Web API
- Oracle Database and PL/SQL

## Project Structure
- Database: Database creation and PL/SQL scripts.
- Backend: ASP.NET Core Web API source code.
- Frontend: React Native source code.
- Screenshots: 16 functional testing images.
- Emulator_Screenshots: 3 additional Android emulator testing images.

## Database Setup
Create a dedicated Oracle database user with the required
permissions and execute DailyNotes_DB_Complete.sql.
The optional test script assumes a fresh schema
with the first generated note ID equal to 1.

## Backend Setup
Open the Backend folder in PowerShell.
Configure DBConnectionString in the API appsettings.json
using your own Oracle database credentials.

Run:

dotnet restore

$env:ASPNETCORE_ENVIRONMENT = "Development"

dotnet run --project ".\Daily Notes .API\Daily Notes .API.csproj" --no-launch-profile --urls "http://0.0.0.0:5000"

Swagger: http://localhost:5000/swagger

## API Endpoints
- GET /api/notes
- GET /api/notes/{id}
- POST /api/notes
- PUT /api/notes/{id}
- DELETE /api/notes/{id}

All database operations use NOTE_PACKAGE.

## Frontend Setup
Install Node.js, JDK, and Android SDK.
Configure the React Native Android development environment.
Open the Frontend folder and run:

npm ci
adb devices
adb reverse tcp:5000 tcp:5000
adb reverse tcp:8083 tcp:8083
npx react-native start --port 8083

In another terminal, run:

npx react-native run-android --port 8083

## Testing Results
Tested successfully on a physical Android device.

- Create Note: Passed
- View Notes List: Passed
- View Note Details: Passed
- Update Note: Passed
- Delete Note: Passed
- Required Field Validation: Passed
- Success Notifications: Passed
- Oracle Data Persistence: Verified

Additional testing on December 10, 2026: the application was launched
on an Android 14 (API 34) emulator. Note creation and list display passed.
For the existing debug APK using port 8081, with Metro running on port 8083,
use adb -s emulator-5554 reverse tcp:8081 tcp:8083 (adjust device ID as needed).

## Known Limitations
Minor Android navigation bar overlap on some screens.
Local HTTP configuration is for development testing.
The emulator experienced intermittent system slowdowns on the test laptop.
Full CRUD testing was performed on the physical Android device.
iOS execution was not tested.

## Security
Real database passwords and generated build files
are excluded from the submission.
