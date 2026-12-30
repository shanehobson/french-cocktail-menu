# New Year's Eve: French Cocktails

A one-page cocktail menu for a New Year's Eve party, live at https://menu.shanehobson.me.

The site is plain HTML and CSS in the `site` folder, so there is no build step. `SPEC.md` describes what the page should contain and how it should feel.

## Working on it

- `npm install` installs the deployment tools.
- `npm run dev` serves the site at http://localhost:8080.
- `npm run deploy` publishes it to AWS, using the `trip-planner` AWS profile.

## Hosting

The `infra` folder holds a small AWS CDK project. It creates a private S3 bucket for the files, a CloudFront distribution that serves them, an HTTPS certificate, and the DNS records for `menu.shanehobson.me`.

To take the site down, run `npm run destroy -w infra`.

## Photo credits

All of the photos have been cropped and color-adjusted.

- French Lemon Martini: [Mathyas Kurmann, Unsplash](https://unsplash.com/photos/clear-martini-glass-with-yellow-liquid-PDBkFjCGfE4)
- Jack Rose: [Sami Aksu, Pexels](https://www.pexels.com/photo/glass-with-red-drink-10484519/)
- French 75: [Missvain, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Phatsy_Kline%27s_Parlor_Lounge_-_December_2021_-_Sarah_Stierch_01.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- Background, the Naples Pier: Charles Patrick Ewing, via Wikimedia Commons, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
