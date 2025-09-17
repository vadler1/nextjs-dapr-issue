This is a nextjs project created to show an issue in combination with the js dapr sdk. It uses a simple binding to invoke a http request to example.com. Launching the site opens a simple page, where you can click two buttons. One triggers the dapr binding through a server action, by submitting a form. The other simply posts a request to an API route with fetch, triggering the same dapr binding.

On the development server this will work just fine.

```bash
dapr run --app-id nextjs-dapr-issue --app-port 3000 --resources-path ./dev/dapr/components -- npm run dev
```

The issue seems to appear with a production build using webpack. First you have to compile:

```bash
npx next build
# or
npm run build
```

And then run the "production" server:
```bash
dapr run --app-id nextjs-dapr-issue --app-port 3000 --resources-path ./dev/dapr/components -- npm run start
```

Now clicking on "fetch request" should cause no issues, but "server action" should fail with an error indicating that DaprClient is not a constructor.

This seems to be fixable by using turbopack with build, and then running the production server again:

```bash
npx next build --turbopack
```
