# Drop365

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.7.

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

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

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








| Task                     | Command                                                                                             |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| Start dev mode           | `docker-compose -f docker-compose.dev.yml up --build`                                               |
| Stop dev                 | `docker-compose -f docker-compose.dev.yml down`                                                     |
| Build production image   | `docker-compose -f docker-compose.prod.yml build`                                                   |
| Run production container | `docker-compose -f docker-compose.prod.yml up -d`                                                   |
| Push image to Docker Hub | `docker tag angular-prod:latest youruser/angular-app:prod && docker push youruser/angular-app:prod` |


<!-- push to docker hub prod -->
<!-- docker tag drop365-angular-prod:latest lukas005/drop365-angular-app:prod && docker push lukas005/drop365-angular-app:prod -->


<!-- push to docker hub dev -->
<!-- docker tag drop365-angular-app:latest lukas005/drop365-angular-app:dev && docker push lukas005/drop365-angular-app:dev -->