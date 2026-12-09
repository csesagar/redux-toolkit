> npm run dev
> npm create vite .

Simple React Snippets

npm install @reduxjs/toolkit react-redux

ctrl+ ` :- to open terminal

npm install tailwindcss @tailwindcss/vite
vite.config.ts:-
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
plugins: [
tailwindcss(),
],
})

index.cs :-
@import "tailwindcss";

html:-

<!doctype html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="/src/style.css" rel="stylesheet">
</head>
<body>
  <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1>
</body>
</html>

> npm i axios

> npm i react-router-dom

https://unsplash.com/developers

developer -> api --> your app https://unsplash.com/oauth/applications --. new app

pexel --login -- image and video api -- request api access

functionName() :- automatically called
functionName :- not called automatically when we put in onclick

{
() => {
functionName()
}
}


pixel:- video
splash :- pic 
tenor :- gif



onsubmit ={submithandler} :- form has dfault behaviour to reload the page when we submit it to prevent from this we use  e.preventDefault();

react-toastify