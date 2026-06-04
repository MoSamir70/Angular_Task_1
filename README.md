# Student Management System --> Angular Task 1

A simple Angular application for managing students.

## Features

* Add a new student
* Display a list of students
* Delete a student from the list
* Two-way data binding using `ngModel`
* Dynamic rendering using `*ngFor`
* Standalone Components (Angular 21)
* Component-based architecture:

  * Header Component
  * Body Component
  * Footer Component

## Technologies Used

* Angular 21
* TypeScript
* HTML
* CSS

## Project Structure

```text
src/
│
├── app/
│   ├── header/
│   │   ├── header.ts
│   │   ├── header.html
│   │   └── header.css
│   │
│   ├── body/
│   │   ├── body.ts
│   │   ├── body.html
│   │   └── body.css
│   │
│   ├── footer/
│   │   ├── footer.ts
│   │   ├── footer.html
│   │   └── footer.css
│   │
│   ├── app.ts
│   ├── app.html
│   └── app.config.ts
│
└── main.ts
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project folder:

```bash
cd student-management
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
ng serve
```

Open your browser and navigate to:

```text
http://localhost:4200
```

## Learning Objectives

This project demonstrates:

* Angular Standalone Components
* Component Communication
* Data Binding
* Event Binding
* Structural Directives (`*ngFor`)
* FormsModule and `ngModel`
* Basic CRUD Operations

## Screenshot

![Student Management System](screenshots/student-management.png)






# StudentManagement

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.9.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


## Author

Muhammad S. Abdelfattah

ITI Angular Training - 2026