# Bonifacio Dental Center website (proposal)

A 3-page static site for Bonifacio Dental Center, Balibago, Angeles City. It is built with Astro on the
Dental Heights template.

| Page          | File                    | Sections                                                           |
|---------------|-------------------------|--------------------------------------------------------------------|
| Home          | src/pages/index.astro   | Hero, services overview, About, patients & testimonials, Visit/Book |
| Services      | src/pages/services.astro| Page hero, all 13 services, health cards & perks, Visit/Book        |
| Our Dentists  | src/pages/dentists.astro| Page hero, both dentist profiles, accreditations, clinic photos, Visit/Book |

All clinic facts live in `src/data/site.ts`, `src/data/clinic.ts` and `src/data/services.json`.
Facts came from the clinic's Facebook page and the old site, bonifaciodental.com.

Before launch:
- Set `url` in `src/data/site.ts`.
- Confirm the clinic hours (`hoursNote`).
- Swap in newer, higher-resolution photos. The current ones come from the old site and are small (≤800px).

Commands: `npm install`, `npm run dev`, `npm run build`.

`_old-site-images/` holds the raw photos downloaded from the old site. `images/` holds the reference screenshots.
