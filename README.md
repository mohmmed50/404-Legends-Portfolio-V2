<a href="https://404legend.space"><img src=".github/readme/banner.webp" alt="404 Legend: the studio's website, in English and Arabic" width="100%"></a>

The website of 404 Legend, a software engineering studio in Egypt. It opens with the visitor's problem, not a list of services: pick the line that sounds like your week, and see what it costs you and what we would build.

**[Visit the site](https://404legend.space)** · [النسخة العربية](https://404legend.space/ar)

<table>
  <tr>
    <td width="50%"><a href="https://404legend.space"><img src=".github/readme/home-en.webp" alt="English home page asking what is slowing your business down" width="100%"></a></td>
    <td width="50%"><a href="https://404legend.space/ar"><img src=".github/readme/home-ar.webp" alt="Arabic home page, laid out right to left" width="100%"></a></td>
  </tr>
</table>

## How it is built

- **Two languages, one set of components.** English lives at `/` and Arabic at `/ar`, mirrored right to left. All the text sits in one typed dictionary.
- **The problem follows the visitor.** The line picked at the top marks the closest project further down and starts the message in the contact form.
- **Nothing is stored.** The contact form opens WhatsApp or the visitor's mail app with the message ready to send.

<img src=".github/readme/technology.webp" alt="Technology section of the site" width="100%">

Next.js 16, React 19, TypeScript, Tailwind CSS 4 and GSAP, deployed on Vercel.

## Run it locally

```bash
git clone https://github.com/mohmmed50/404-Legends-Portfolio-V2.git
cd 404-Legends-Portfolio-V2
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000). No environment variables are needed.

| Path | What is in it |
| --- | --- |
| `src/app` | Routes, metadata, sitemap and the share image |
| `src/components` | The sections of the page |
| `src/lib/i18n.ts` | The site's text, in both languages |
| `src/lib/site.ts` | Contact details and links |
| `public` | Logos, project screenshots and technology icons |

Technology icons come from [Devicon](https://devicon.dev), under the [MIT license](public/tech/LICENSE.txt).
