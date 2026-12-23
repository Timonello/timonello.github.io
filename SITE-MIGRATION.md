# Portfolio 2026 migration

The route table uses the archive's published paths. The frame IDs below refer to the archive's `manifest.designReferences`. Each page is adapted from its generated React export.

| Route | Webpage ID | Reference frames | Implementation |
| --- | --- | --- | --- |
| `/` | `239:146` | `239:147`, `239:164`, `239:181` | `src/portfolio/home.tsx` |
| `/home_old` | `141:231` | `141:232`, `224:2923`, `141:561` | `src/portfolio/alternate-home.tsx` |
| `/case-1` | `3:680` | `3:681`, `174:7976`, `4:819` | `src/portfolio/data-catalog.tsx` |
| `/prototype-1` | `290:331` | `290:332`, `290:479`, `290:626` | `src/portfolio/catalog-prototype.tsx` |
| `/case-2` | `94:624` | `94:627`, `95:113236` | `src/portfolio/investment-tool.tsx` |
| `/prototype-2` | `291:218` | `291:219`, `291:331` | `src/portfolio/investment-prototype.tsx` |
| `/case-3` | `125:6108` | `125:6109`, `125:6628` | `src/portfolio/real-estate.tsx` |
| `/case-4` | `192:366` | `192:367`, `192:479` | `src/portfolio/design-system.tsx` |

| Source feature | Status |
| --- | --- |
| CMS | The archive contains no collections, items, or CMS routes. The site needs no backend. |
| `codelayer-5/main.tsx` | Rotating hero copy adapted in `Charts`. |
| `codelayer-6/main.tsx` through `codelayer-9/main.tsx` | In-view metrics implemented in `Metric`. |
| `codelayer-10/main.tsx` | Circuit animation adapted in `Circuit`. |
| `codelayer-18/main.tsx` | Design system examples implemented in `Carousel`. |
| `codelayer-2`, `codelayer-4`, `codelayer-11` through `codelayer-14`, `codelayer-16`, `codelayer-324-221`, `codelayer-324-226`, `193:143/Lightbox.tsx` | Exports present in the archive, with no matching mounted instance found in the generated pages. |
| Video fills | The eight original videos were recovered from the published site and bundled locally. Reference stills cover loading, playback error, and reduced motion. The prototype pages show the archived walkthroughs; they are not separate interactive simulations. |
| Custom head code | The source's Hotjar tracking script was not carried over. The favicon, share image, language, title, and description were retained. |

The native design references were used for implementation. A React render smoke test covered all 20 reference frames across the eight routes, confirmed the internal link destinations and scroll target IDs, and checked that referenced assets were present. Pixel comparison against an independent browser capture, intermediate viewport behavior, keyboard interactions, video playback, and end-to-end external navigation were not verified in the live preview.
