// ============================================================
// BLOG-POSTS.JS – články na blog
// ============================================================
// Nový článek = zkopírovat jeden blok { ... }, a přepsat ho.
//   slug     → adresa článku (malá písmena, pomlčky, bez diakritiky)
//   date     → "RRRR-MM-DD"; nejnovější je vždy první
//   category → filtr se z kategorií vytvoří sám
//   cover    → obrázek na kartě článku (nepovinný)
//   text     → prázdný řádek = nový odstavec, "## " = mezititulek, "- " = odrážka,
//              "> " = zvýrazněná myšlenka
// Grafické bloky (každý začíná po prázdném řádku):
//   [phase] Kdy | Název          → krok na časové ose, platí do dalšího [phase] nebo [end]
//   [stats]  + řádky "číslo | popisek"
//   [images] + řádky "cesta | popisek"
//   [video] cesta.mp4 | nahled.jpg | popisek
// Anglická verze (en) je nepovinná, bez ní se ukáže česká.

const BLOG_POSTS = [
  {
    slug: "jeden-email-spider",
    date: "2027-01-01",
    category: { cs: "Obchod", en: "Sales" },
    cover: "images/blog/spider-poster-spotlight.jpg",
    title: {
      cs: "Jeden e-mail mě dostal k jedné z největších rodinných firem v Česku",
      en: "One e-mail got me to one of the largest family businesses in Czechia",
    },
    excerpt: {
      cs: "První odezva byla spíš negativní a pak přišlo i odmítnutí. Dnes jsme pro Spider strategický partner pro růst.",
      en: "The first reaction was rather negative, and then came a refusal. Today we are Spider's strategic partner for growth.",
    },
    text: {
      cs: `Spider vyrábí dálkově ovládané svahové sekačky a prodává je přes dealery ve 46 zemích. Nikoho jsem tam neznal. Napsal jsem jim e-mail.

[stats]
1 | první e-mail bez doporučení
asi 11 | e-mailů do domluvené schůzky
4 dny | od zadání k hotové ukázce

[phase] Září 2026 | První e-mail
Napsal jsem otevřeně, co na jejich marketingu vidím zvenku a co bych dělal jinak. Odpověď přišla ještě ten večer a byla spíš negativní.

Nevadilo mi to. Mým cílem nebyla hned domluvená schůzka ani podepsaná smlouva. Chtěl jsem získat pozornost, a tu jsem měl.

[phase] O týden později | Odmítnutí
Uznal jsem, že část mého e-mailu byla domněnka, a poslal reference i první návrhy. Nezaujaly a přišlo odmítnutí.

Tady by to většina firem vzdala. Já si stál za svým: za naší prací, její kvalitou a našimi hodnotami.

> Odmítnutí neznamená konec. Jen zákazník ještě nevidí hodnotu, kterou mu můžete přinést.

[phase] Říjen 2026 | Nejdřív hodnota, pak schůzka
Po necelém měsíci jsem se ozval znovu. Nechtěl jsem smlouvu, nabídl jsem ukázku práce zdarma. Dostali jsme zadání k nové sekačce Trimmaster 90 a nasadili na něj celý tým.

Za čtyři dny měli v Spideru návrh webu s 3D modelem stroje, grafiku a pět videí.

[images]
images/blog/spider-web-3d.jpg | Návrh webu s 3D modelem, který si návštěvník otočí
images/blog/spider-blender.jpg | Stroj jsme ručně vymodelovali v Blenderu

[video] videos/spider-trimmaster-3d.mp4 | images/blog/spider-3d-poster.jpg | 3D model rozložený na jednotlivé díly

Odpověď přišla ještě ten večer, i s termínem osobní schůzky u nich ve firmě. Ukázal jsem něco, co za pozornost stálo.

[phase] Začátek spolupráce | Menší projekty
Začali jsme menšími projekty a podklady pro obchodníky. Na nich si obě strany vyzkoušely, jak se spolu pracuje.

[images]
images/blog/spider-poster-action.jpg | Kreativa k Trimmaster 90
images/blog/spider-poster-slope.jpg | Jedna výhoda, jeden obrázek
images/work-spider.jpg | U Spideru osobně

[phase] Listopad 2026 | Promo video pro bioPRESSMASTER
Pak jsme dostali šanci natočit promo video k novému patentovanému přístroji bioPRESSMASTER. Spider ho ukazoval vedení John Deere.

Ohlasy byly pozitivní. Nejen na kvalitu zpracování a na to, jak dokážeme vysvětlit technologii, ale i na naši rychlost a spolupráci.

[video] videos/spider-biopressmaster.mp4 | images/blog/spider-biopressmaster.jpg | Promo video bioPRESSMASTER

[phase] Dnes | Nový mezinárodní web
Díky tomu přišla další zakázka: nový mezinárodní web. Pracujeme na něm právě teď a chceme, aby byl jedinečný nejen v Česku, ale i ve světě.

Spolupráce nějak začala. Důležité je, že se rozvíjí. Dnes jsme pro Spider strategický partner pro růst napříč celým světem.

[end]

## Co si z toho vzít

- Cílem prvního e-mailu je pozornost, ne podpis.
- Negativní odpověď je pořád odpověď. Dá se na ni navázat.
- Když slova nestačí, ukažte práci.
- Začněte malým projektem. Velké přijdou, když ten malý dopadne dobře.`,
      en: `Spider builds remote-controlled slope mowers and sells them through dealers in 46 countries. I did not know anyone there. I wrote them an e-mail.

[stats]
1 | first e-mail, no introduction
about 11 | e-mails before the meeting was set
4 days | from brief to finished showcase

[phase] September 2026 | The first e-mail
I wrote openly what I could see of their marketing from the outside and what I would do differently. The reply came that same evening and it was rather negative.

I did not mind. My goal was not an instant meeting or a signed contract. I wanted to get their attention, and I had it.

[phase] A week later | The refusal
I admitted that part of my e-mail had been an assumption, and sent references and first concepts. They did not impress, and a refusal came.

This is where most companies would give up. I stood by our work, its quality and our values.

> A refusal is not the end. The customer just does not see the value you can bring yet.

[phase] October 2026 | Value first, meeting second
Just under a month later I got in touch again. I did not ask for a contract, I offered a free sample of our work. We got a brief for the new Trimmaster 90 mower and put the whole team on it.

Four days later Spider had a website concept with a 3D model of the machine, graphics and five videos.

[images]
images/blog/spider-web-3d.jpg | Website concept with a 3D model visitors can rotate
images/blog/spider-blender.jpg | We modelled the machine by hand in Blender

[video] videos/spider-trimmaster-3d.mp4 | images/blog/spider-3d-poster.jpg | The 3D model taken apart piece by piece

The reply came that same evening, with a date for a meeting in person at their company. I had shown something worth their attention.

[phase] The start | Smaller projects
We began with smaller projects and materials for their salespeople. They let both sides find out what working together is like.

[images]
images/blog/spider-poster-action.jpg | Trimmaster 90 creative
images/blog/spider-poster-slope.jpg | One benefit, one image
images/work-spider.jpg | At Spider in person

[phase] November 2026 | Promo video for bioPRESSMASTER
Then we got the chance to make a promo video for the new patented bioPRESSMASTER. Spider showed it to the management of John Deere.

The response was positive. Not only to the quality and the way we can explain technology, but also to our speed and collaboration.

[video] videos/spider-biopressmaster.mp4 | images/blog/spider-biopressmaster.jpg | bioPRESSMASTER promo video

[phase] Today | A new international website
That led to the next contract: a new international website. We are working on it right now and want it to be unique not only in Czechia but worldwide.

Every partnership starts somehow. What matters is that it grows. Today we are Spider's strategic partner for growth across the world.

[end]

## What to take from it

- The goal of a first e-mail is attention, not a signature.
- A negative reply is still a reply. You can build on it.
- When words are not enough, show your work.
- Start with a small project. Big ones come when the small one goes well.`,
    },
  },
  {
    slug: "proc-jsem-postavil-hlasove-crm",
    cover: "images/hlasove-crm.jpg",
    date: "2026-12-29",
    category: { cs: "Technologie", en: "Technology" },
    title: {
      cs: "Proč jsem si postavil vlastní hlasové CRM",
      en: "Why I built my own voice-first CRM",
    },
    excerpt: {
      cs: "Testuji ho jako obchodník a upravuji jako vývojář. Zápis po hovoru stačí namluvit a podle mého odhadu to ušetří i 50 minut denně.",
      en: "I test it as a salesperson and improve it as a developer. You just speak your call notes, which by my estimate can save up to 50 minutes a day.",
    },
    text: {
      cs: `Každý obchodník to zná. Schůzka dopadne dobře, sednete do auta, zazvoní telefon a poznámka do CRM počká na večer. Večer už si půlku nepamatujete a follow-up zapadne.

Tak jsem si postavil vlastní CRM, kterému stačí říct, co se stalo. Právě na něm je nejvíc vidět, jak propojuji obchod s technickými znalostmi.

[stats]
1,5 min | nejdéle trvá zápis hlasem místo 3 až 5 minut psaní
50 min | úspora denně při 20 záznamech
16 hodin | úspora měsíčně na jednoho obchodníka

Čísla jsou můj odhad: počítám s úsporou 2,5 minuty na záznam a 20 pracovními dny v měsíci.

## Jak to funguje

[images]
images/hlasove-crm.jpg | Hlasové CRM, které jsem si postavil

[phase] Krok 1 | Po hovoru namluvím, co se stalo
Třeba: „Volal jsem s Novákem z firmy XY, chtějí nabídku na web, ozvat se příští pátek.“

[phase] Krok 2 | AI z toho udělá záznam
Řeč se přepíše na text a AI z něj vytáhne firmu, kontakt, shrnutí hovoru a další krok s datem. Firmu i kontakt zkusí rovnou najít mezi těmi, které už v systému jsou.

[phase] Krok 3 | Zkontroluji a uložím
Žádný formulář, žádné přepisování z papíru. Celé to zabere 1 až 1,5 minuty.

[phase] Krok 4 | „Můj den“ pohlídá zbytek
Ráno vidím, komu se mám ozvat, co je po termínu a který obchod nemá naplánovaný další krok.

[end]

> Největší ztráta v obchodu nejsou minuty, ale zapomenuté follow-upy.

## Obchod nejsou jen hezká slova

Obchod není jen o tom, jak hezky mluvíte s lidmi a jak dobře znáte lidskou psychologii. Jde i o strategii a rozhodování podle dat.

Proto v CRM sleduji, kolik firem jsem za den kontaktoval, jak plním denní cíl a kde jsou rozjednané obchody. Podle toho vím, komu se věnovat dál a co změnit.

## Testuji jako obchodník, upravuji jako vývojář

Rozumím obchodu i IT, takže nástroj můžu sám používat i sám měnit. Vylepšuji ho pořád a pokaždé stejně.

[phase] Obchodník | Používám ho v praxi
Zapisuji do něj vlastní hovory a schůzky. Hned poznám, co mě zdržuje.

[phase] Otázka | Který krok je tu zbytečný?
Projdu cestu od hovoru k uloženému záznamu a hledám, co se dá vynechat.

[phase] Vývojář | Upravím ho a zkouším znovu
Zbytečný krok odstraním a další den s nástrojem zase pracuji jako obchodník.

[end]

Díky tomu si aplikace třeba pamatuje nastavené filtry, umí vytáhnout kontakt z podpisu e-mailu a při importu leadů hlídá duplicity. Přehled pro vedení vzniká sám při práci, bez psaní reportů.

## Co nástroj neřeší

- V hlučném prostředí přepis chybuje a je potřeba ho opravit.
- Jména firem a e-maily je nutné zkontrolovat, AI je občas zkomolí.
- Čas ušetří jen tomu, kdo zapisuje hned po hovoru.

## Co si z toho vzít

Než koupíte další nástroj, projděte si s obchodníky jeden jejich den a u každého kroku se zeptejte, jestli tam musí být.`,
      en: `Every salesperson knows it. The meeting goes well, you get in the car, the phone rings and the CRM note waits until the evening. By then you have forgotten half of it and the follow-up is lost.

So I built my own CRM that you simply tell what happened. It is the best example of how I combine sales with technical know-how.

[stats]
1.5 min | at most to log a call by voice instead of 3 to 5 minutes of typing
50 min | saved a day with 20 records
16 hours | saved a month per salesperson

These figures are my estimate, based on 2.5 minutes saved per record and 20 working days a month.

## How it works

[images]
images/hlasove-crm.jpg | The voice-first CRM I built

[phase] Step 1 | After a call I say what happened
For example: “I spoke to Novák from company XY, they want a quote for a website, call back next Friday.”

[phase] Step 2 | AI turns it into a record
Speech becomes text and AI pulls out the company, the contact, a summary and the next step with a date. It also tries to match the company and contact with those already in the system.

[phase] Step 3 | I check it and save
No form, no copying from paper. The whole thing takes 1 to 1.5 minutes.

[phase] Step 4 | “My day” takes care of the rest
In the morning I see who to contact, what is overdue and which deal has no next step planned.

[end]

> The biggest loss in sales is not minutes, it is forgotten follow-ups.

## Sales is more than nice words

Sales is not only about how well you talk to people and how much you know about human psychology. It is also about strategy and a data-driven approach.

That is why I use the CRM to track how many companies I contacted in a day, how I am doing against my daily target and where my open deals stand. It tells me who to focus on next and what to change.

## I test as a salesperson and improve as a developer

I understand both sales and IT, so I can use the tool and change it myself. I keep improving it, always in the same way.

[phase] Salesperson | I use it in practice
I log my own calls and meetings in it, so I notice straight away what slows me down.

[phase] Question | Which step is unnecessary?
I go through the path from a call to a saved record and look for anything that can go.

[phase] Developer | I change it and try again
I remove the unnecessary step, and the next day I am back to using the tool as a salesperson.

[end]

That is why the app remembers your filters, can pull a contact from an e-mail signature and checks for duplicates when importing leads. The overview for management builds itself as people work, with no reports to write.

## What it does not solve

- In a noisy place the transcript contains mistakes and needs correcting.
- Company names and e-mail addresses must be checked, as AI sometimes garbles them.
- It only saves time for people who log right after the call.

## What to take from it

Before you buy another tool, walk through one day with your salespeople and ask of every step whether it needs to be there.`,
    },
  },
  {
    slug: "tri-pilire-rustu-firmy",
    cover: { cs: "images/blog/tri-pilire.svg", en: "images/blog/three-pillars.svg" },
    date: "2026-12-27",
    category: { cs: "Marketing", en: "Marketing" },
    title: {
      cs: "Tři pilíře, na kterých stojí růst firmy",
      en: "The three pillars of company growth",
    },
    excerpt: {
      cs: "Firmy nechtějí platit za krásná videa bez výsledků. Chtějí systém, který jim přivede peníze, ušetří čas a zajistí dlouhodobý růst.",
      en: "Companies do not want to pay for beautiful videos without results. They want a system that brings in money, saves time and delivers long-term growth.",
    },
    text: {
      cs: `Postupně jsem si uvědomil jednu věc. Firmy nechtějí platit jen za krásná videa, weby nebo reklamy, které vidí hodně lidí, ale nic nepřinesou. Chtějí systém, který jim přivede peníze, ušetří čas a zajistí dlouhodobý růst.

Ten systém jsem rozdělil na tři pilíře, které spolu úzce souvisí.

[images]
images/blog/tri-pilire.svg | Místo, kde vzniká konverze, cesta k němu a značka

[phase] Pilíř 1 | Místo, kde vzniká konverze
Nejčastěji je to web, e-shop nebo aplikace. Může to být ale i kamenný obchod nebo networkingová akce. Je na vás, co si jako základní místo určíte.

Důležité je, jak dobře to místo funguje. Rozhoduje jediné: jestli na něm zákazník s co nejmenším třením udělá to, co po něm chcete. Pošle poptávku, nakoupí nebo si domluví schůzku.

[phase] Pilíř 2 | Cesta, která na to místo přivede správné lidi
Dnes jsou to hlavně výkonnostní kampaně na Metě, Googlu a Skliku. Stejně dobře to ale můžou být letáky nebo reklama v televizi.

Vždy vybíráme způsob, který vaše ideální zákazníky nebo partnery zaujme natolik, že se na to místo opravdu vydají.

[phase] Pilíř 3 | Jméno, které zůstane
Tenhle pilíř většina podnikatelů zanedbává a jeho hodnotu zatím nedoceňuje. Přitom umí firmě dlouhodobě šetřit peníze a viděli jsme to i v číslech.

Když vypnete kampaně a nemáte značku, najednou jako byste neexistovali. Video natočené před rokem vám přitom může přivést dobrého zákazníka i dnes.

Buduje také důvěru. Když jdu na schůzku s člověkem, který mě už zná, uzavřeme spolupráci mnohem častěji.

[end]

## Když reklama může na chvíli počkat

U několika klientů jsme zažili, že jim lidé začali psát sami, jen díky jejich značce. Jeden z nich dokonce mohl na nějakou dobu vypínat výkonnostní kampaně. Poptávky, které chodily organicky z Instagramu a Facebooku, mu na jeho kapacitu stačily. Na rozpočtu do reklamy tak ušetřil vyšší desítky tisíc korun.

> Značka není ozdoba pro velké firmy. Měl by ji budovat každý, kdo to s podnikáním myslí vážně.

Do budoucna vám může ušetřit opravdu hodně peněz. A čím později začnete, tím větší náskok dáváte konkurenci, která to už pochopila.

## Chybí vám některý z pilířů?

Máte pocit, že vám jeden z nich chybí? Nebo chcete zjistit, který by šel ve vaší firmě posílit? Zarezervujte si nezávaznou konzultaci a jdeme na to.`,
      en: `Over time I came to realise one thing. Companies do not want to pay just for beautiful videos, websites or ads that many people see but that bring nothing in. They want a system that brings in money, saves time and delivers long-term growth.

I broke that system down into three closely connected pillars.

[images]
images/blog/three-pillars.svg | The place where people convert, the road to it and the brand

[phase] Pillar 1 | The place where people convert
Most often it is a website, an e-shop or an app. But it can also be a physical shop or a networking event. It is up to you what you choose as your main place.

What matters is how well that place works. One thing decides it: whether customers can do what you want them to do there with as little friction as possible. Send an enquiry, buy or book a meeting.

[phase] Pillar 2 | The road that brings the right people there
Today that mostly means performance campaigns on Meta, Google and Sklik. But it can just as well be leaflets or a TV commercial.

We always choose the way that catches the attention of your ideal customers or partners strongly enough for them to actually go there.

[phase] Pillar 3 | A name that stays
Most business owners neglect this pillar and do not yet appreciate its value. Yet it can save a company money in the long run, and we have seen that in the numbers too.

If you switch off your campaigns and have no brand, it is suddenly as if you did not exist. A video made a year ago, on the other hand, can still bring you a good customer today.

It also builds trust. When I go to a meeting with someone who already knows me, we close the deal far more often.

[end]

## When advertising can wait a while

With several clients we have seen people start writing to them on their own, simply because of their brand. One of them was even able to switch off performance campaigns for a while. The enquiries coming in organically from Instagram and Facebook were enough for their capacity. That saved them tens of thousands of Czech crowns in ad budget.

> A brand is not decoration for big companies. Everyone who is serious about their business should be building one.

It can save you a great deal of money in the future. And the later you start, the bigger the head start you give to competitors who have already understood this.

## Is one of your pillars missing?

Do you feel that you are missing one of them? Or would you like to find out which one could be strengthened in your company? Book a no-obligation consultation and let's get started.`,
    },
  },
];
