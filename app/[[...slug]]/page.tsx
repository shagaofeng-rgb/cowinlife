import { notFound } from 'next/navigation';
import { getPage, getIndex } from '@/lib/content';
import Website from '@/components/Website';
import InteriorPage from '@/components/interior/InteriorPage';
import { getInteriorContent } from '@/lib/interior-content';
import { getPublicSeoOverride } from '@/lib/public-seo';
import { brandText } from '@/lib/optimize-page';
type Props = { params: Promise<{ slug?: string[] }> };
// Pages and editorial additions ship with the deployment. The SEO editor
// already expires both the public SEO tag and the affected URL on save.
export const revalidate = 86400;
export function generateStaticParams() {
  return [
    { slug: [] },
    ...['product.html', 'news.html', 'about-us.html', 'contact-us.html', 'expandable-container-house.html']
      .map(name => ({ slug: [name] })),
  ];
}
export const dynamic = 'force-static';
export async function generateMetadata({ params }: Props) {
  const { slug = [] } = await params;
  const path = '/' + slug.join('/');
  const page = await getPage(path);
  const configured = page ? await getPublicSeoOverride(path) : undefined;
  const title = brandText(configured?.title || page?.title || 'Cowinlife');
  const description = brandText(configured?.description || page?.description || '');
  // Imported external canonicals must never send search engines to the old company.
  let canonical = path;
  if (configured?.canonical) {
    try {
      const url = new URL(configured.canonical, 'https://www.cowinlife.com');
      if (['cowinlife.com', 'www.cowinlife.com'].includes(url.hostname) && !/dxh/i.test(url.pathname)) canonical = url.href;
    } catch { /* Use this page's canonical when a stored URL is invalid. */ }
  }
  return {
    title,
    description,
    alternates: { canonical },
  };
}
export default async function Page({ params }: Props) {
  const { slug = [] } = await params;
  const pathname = '/' + slug.join('/');
  const page = await getPage(pathname);
  if (!page) notFound();

  if (pathname === '/') {
    const { html, styles, carousels, inquiryHtml, thumbnail, displayTitle } = page;
    return <Website page={{ html, styles, carousels, inquiryHtml, thumbnail, displayTitle }} />;
  }

  const index = await getIndex();
  const entry = index.find(item => item.path === pathname);
  if (!entry) notFound();
  const interior = getInteriorContent(page, entry, index);
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/modular-home-standard-plan-variations.html")) interior.cards.unshift({"href":"/industry-news/modular-home-standard-plan-variations.html","title":"When does a standard modular house become a custom order?","description":"A standard drawing gives a buyer and a factory a common starting point. Its value depends on preserving a clear record of what changes at each site.","kind":"article","photo":{"src":"/industry-news/modular-home-standard-plan-variations.webp","alt":"Compact single-storey modular home with pale cladding and a timber deck","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/expandable-home-furniture-route.html")) interior.cards.unshift({"href":"/industry-news/expandable-home-furniture-route.html","title":"Will the furniture still fit when the room changes use?","description":"Trace the largest item through every turn on the furnished plan. A bedroom that can become a study on paper may still require a wardrobe to be dismantled before the change is possible.","kind":"article","photo":{"src":"/industry-news/expandable-home-furniture-route.webp","alt":"Open doorway from a compact modular living space onto a deck","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/modular-framework-release.html")) interior.cards.unshift({"href":"/industry-news/modular-framework-release.html","title":"Which modular housing quantities belong in a firm order?","description":"Separate the number of homes a programme might need from the units that have a confirmed release. The difference determines how much stock and transport a buyer can responsibly book.","kind":"article","photo":{"src":"/industry-news/modular-framework-release.webp","alt":"Model home in front of a row of prefabricated houses on an overcast day","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/temporary-modular-site-works.html")) interior.cards.unshift({"href":"/industry-news/temporary-modular-site-works.html","title":"A €3.58 million contract that cannot tell you the price of a module","description":"Dividing a project total by its unit count gives an average share of the contract. That figure can travel a long way from the cost of a building delivered to the gate.","kind":"article","photo":{"src":"/industry-news/temporary-modular-site-works.webp","alt":"Modular units being placed beside newly prepared paths and unfinished landscaping on an unoccupied building site","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/modular-shipment-milestones.html")) interior.cards.unshift({"href":"/industry-news/modular-shipment-milestones.html","title":"Which date starts the rent on a workforce camp?","description":"A camp operator booking temporary beds needs to know when the first crew can move in. A dispatch date leaves that question open.","kind":"article","photo":{"src":"/industry-news/modular-shipment-milestones.webp","alt":"Folded expandable housing modules in a shipping yard with a single opened unit in the distance","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/modular-house-repair-contact.html")) interior.cards.unshift({"href":"/industry-news/modular-house-repair-contact.html","title":"Who gets the first call when a modular home needs a repair?","description":"A replacement door handle can take longer to order than to fit. The delay often starts with a simple question. Who can approve the order?","kind":"article","photo":{"src":"/industry-news/modular-house-repair-contact.webp","alt":"Small modular homes facing a shared path, with one front door ajar","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/housing-programme-lock-up-date.html")) interior.cards.unshift({"href":"/industry-news/housing-programme-lock-up-date.html","title":"Thirteen months to lock-up leaves a question for the moving van","description":"When a housing programme quotes a build time, find the two events that start and stop the clock before booking a move.","kind":"article","photo":{"src":"/industry-news/housing-programme-lock-up-date.webp","alt":"A low residential building with installed windows, unfinished paths and a moving van outside","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/worker-housing-bedroom-brief.html")) interior.cards.unshift({"href":"/industry-news/worker-housing-bedroom-brief.html","title":"A worker housing plan needs a shift pattern","description":"Someone leaving for an early shift may need the kitchen while a housemate is just getting to sleep.","kind":"article","photo":{"src":"/industry-news/worker-housing-bedroom-brief.webp","alt":"Interior of a compact modular home with a quiet closed bedroom door beside a narrow corridor and a kitchen at the far end","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/worker-village-next-use.html")) interior.cards.unshift({"href":"/industry-news/worker-village-next-use.html","title":"A second life for the workers’ village starts with the room plan","description":"A room that works for a shift worker may need a different entrance and storage arrangement if it later takes short-stay guests.","kind":"article","photo":{"src":"/industry-news/worker-village-next-use.webp","alt":"A compact white expandable cabin with dark window frames and a timber step on an open rural site, a second cabin in the distance","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/temporary-housing-shared-room-schedule.html")) interior.cards.unshift({"href":"/industry-news/temporary-housing-shared-room-schedule.html","title":"What sits outside the 89 homes in Camden’s announcement?","description":"A housing count gives a buyer a starting quantity. It leaves out the room where a family meets a support worker or children gather after school.","kind":"article","photo":{"src":"/industry-news/temporary-housing-shared-room-schedule.webp","alt":"White modular home with a separate covered seating space across a landscaped courtyard","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/prefab-display-house-delivery-width.html")) interior.cards.unshift({"href":"/industry-news/prefab-display-house-delivery-width.html","title":"What travels in one piece when a prefab house leaves the exhibition?","description":"The width a visitor remembers from a display home is usually the width of the finished room. The person organising delivery needs a different dimension.","kind":"article","photo":{"src":"/industry-news/prefab-display-house-delivery-width.webp","alt":"A compact folded white expandable container house on a flatbed trailer beside a finished unit with its side sections extended at a factory yard","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/second-home-window-view.html")) interior.cards.unshift({"href":"/industry-news/second-home-window-view.html","title":"A furnished modular home starts with the space to open a door","description":"A bed can fit the floor plan and still leave the occupant nowhere to put a chair once the front door swings open.","kind":"article","photo":{"src":"/industry-news/second-home-window-view.webp","alt":"Compact furnished modular dwelling interior with a bed, small kitchen and a single chair beside the window, clear path from the door","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/detachable-container-house-handover-items.html")) interior.cards.unshift({"href":"/industry-news/detachable-container-house-handover-items.html","title":"What comes with a detachable container house at handover?","description":"A dealer can time a crew putting up a cabin. The contractor buying it wants to know when the first shift can move in.","kind":"article","photo":{"src":"/industry-news/detachable-container-house-handover-items.webp","alt":"A steel room frame and bundled wall panels in front of assembled cabins","width":1440,"height":810}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/guest-cabin-room-mix.html")) interior.cards.unshift({"href":"/industry-news/guest-cabin-room-mix.html","title":"Thirteen cabins can mean three different orders","description":"The site plan shows thirteen identical rectangles. The room schedule tells a different story once the operator allocates beds, storage and access to each unit.","kind":"article","photo":{"src":"/industry-news/guest-cabin-room-mix.webp","alt":"Small white modular guest cabin with a steel perimeter frame and panel walls, seen through an open doorway with a timber bunk bed inside","width":1672,"height":941}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/modular-classroom-second-site-cost.html")) interior.cards.unshift({"href":"/industry-news/modular-classroom-second-site-cost.html","title":"What will it cost to move a modular classroom to the next school?","description":"A classroom that fits the first playground may need a different entrance at the second school. Price the move while both layouts are still on the table.","kind":"article","photo":{"src":"/industry-news/modular-classroom-second-site-cost.webp","alt":"A separate modular classroom and an access ramp beside a fenced school refurbishment","width":1440,"height":810}});
  if (pathname === "/news.html" && !interior.cards.some(card => card.href === "/industry-news/classroom-access-site-work.html")) interior.cards.unshift({"href":"/industry-news/classroom-access-site-work.html","title":"Where does a modular classroom quote leave off and site work begin?","description":"A price per classroom can hide a sizeable difference between two bids. One supplier may have priced a building delivered to the gate. The other may have allowed for changes to the route through the school grounds.","kind":"article","photo":{"src":"/industry-news/classroom-access-site-work.webp","alt":"White steel-framed modular teaching room with sandwich panel walls beside a gravel access road on an empty site","width":1672,"height":941}});
  const view = <InteriorPage page={interior} />;
  if (pathname === "/modhome-guarantee-modular-delivery.html") {
    return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"NewsArticle","inLanguage":"en","mainEntityOfPage":"https://cowinlife.com/modhome-guarantee-modular-delivery.html","headline":"Tasmania’s ModHome Guarantee puts delivery evidence in focus","description":"Before paying a modular housing milestone, buyers should be able to match the unit in the factory to a drawing, a delivery route and a prepared site.","image":["https://cowinlife.com/cleaned/modhome-guarantee-modular-delivery.webp"],"datePublished":"2026-12-12T19:35:00+08:00","dateModified":"2026-12-12T19:35:00+08:00","author":{"@type":"Organization","name":"Cowinlife","url":"https://cowinlife.com"},"publisher":{"@type":"Organization","name":"Cowinlife"},"citation":{"@type":"CreativeWork","name":"Nation-leading ModHome Guarantee opens entirely new market | Premier of Tasmania","url":"https://www.premier.tas.gov.au/latest-news/2026/december/nation-leading-modhome-guarantee-opens-entirely-new-market","publisher":{"@type":"Organization","name":"Office of the Premier of Tasmania"}},"about":{"@type":"Thing","name":"20 ft expandable container house","url":"https://cowinlife.com/20ft-expandable-container-house.html"}})}} />{view}</>;
  }
  if (pathname === "/modular-housing-factory-site-delivery.html") return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"Article","headline":"When can a factory-built home actually reach the site?","description":"Factory capacity and a move-in date answer different questions. To compare modular housing offers, ask when each unit can leave the factory and when the site can receive it.","inLanguage":"en","mainEntityOfPage":"https://cowinlife.com/modular-housing-factory-site-delivery.html","datePublished":"2026-12-12","author":{"@type":"Organization","name":"Cowinlife","url":"https://cowinlife.com"},"publisher":{"@type":"Organization","name":"Cowinlife"},"citation":"https://www.wolverhampton.gov.uk/news/new-factory-comes-wolverhampton-accelerate-delivery-ultra-low-energy-affordable-homes","image":"https://cowinlife.com/cleaned/modular-housing-factory-site-delivery.webp"}).replace(/</g,"\\u003c")}} />{view}</>;
  return view;
}
