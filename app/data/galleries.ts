/**
 * Every photo collection on the site.
 *
 * Each collection's photos live in a published Google Sheet: one Cloudinary
 * URL per row, no header. To add a collection, publish a sheet as CSV
 * (File → Share → Publish to web → CSV) and add an entry here. The route
 * /arts/<medium>/<slug> and the tile on /arts/<medium> are generated from it.
 */

export type Medium = "film" | "digital";

export type Gallery = {
  /** URL segment: /arts/<medium>/<slug> */
  slug: string;
  /** Text on the tile in the /arts/<medium> grid */
  label: string;
  title: string;
  subtitle: string;
  /** Cloudinary image used as the tile background */
  cover: string;
  /** Published-to-web CSV of the sheet listing this collection's photos */
  sheetUrl: string;
  /** Paragraphs shown above the photos */
  description: string[];
};

export const galleries: Record<Medium, Gallery[]> = {
  film: [
  {
    slug: "road-cycling",
    label: "road cycling",
    title: "come with me! - road cycling",
    subtitle: "2023 - Present",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136024/road_z1b27k.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQh8BqZp3IJcwTyEttw0FOCAouCpm43nE-hmC7UcZay7nMfCVfndG96YHvBfDJ0gB1HynwN-IU2GpSS/pub?gid=0&single=true&output=csv",
    description: [
      "Nature is, has been, and will always be the main stage for sport. Its magnificent features are like no other, providing the ultimate challenge for athletes to tackle. Its natural complexities continue to push engineers to design the right tools for athletes to perform in the most breathtaking of sites. From mountains to sea, valleys to rivers, tundra to jungle, there is always a sport to be practiced, and a sight to behold.",
      "In this collection of photographs I take on the life-long dream of mine of exploring nature and attempting the sports practiced in such sceneries. With me, I bring a small LOMO LC-A film camera, the tools required, friends, and a desire to capture my experience through a set of photographs. I focus on capturing the nature around us, the fun there is to be had, and the incredible sites that allow us to experience the sport.",
      "Road cycling is fast. A team sport, where by riding behind the wheel of a teammate, you save around 30% of energy due to aerodynamics and a decrease in drag. This phenomenon creates a group of tightly packed cyclists, working together and rotating pulls at the front of the peloton. A group of now friends communicating potholes, when braking is happening, cars on your left, and anything the others need to know to keep everyone from crashing. It is a sport of trust, about predictability, as we all know that if one of us goes down, we are going down with them. Riding fast is easy near the back of the peloton, it is also the most dangerous section of the peloton. It is where all you can see is your teammates butt, their rear wheel, and the landscapes and teammates to your sides. It is a scary place to be in, but trust me when I say you'll probably want to be near the back when the burn starts to take over your legs, or your heart rate skyrockets. Cycling brings you to a close knit community, where if you get dropped from the peloton, someone will likely drop back with you. It is all worth it. The friends made, the conversations shared, the adrenaline rush, the shared workload, and so much more makes cycling in a group an addicting experience.",
    ],
  },
  {
    slug: "bouldering",
    label: "bouldering",
    title: "come with me! - bouldering",
    subtitle: "2023",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136017/bouldering_wviwie.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRlom03bx-mTW6ct4vFIJnfRDiRbtLlDSmSMj156dAexJuufNkIEzGy228t-bCHonbYbtGbGrrmqYY4/pub?gid=0&single=true&output=csv",
    description: [
      "Nature is, has been, and will always be the main stage for sport. Its magnificent features are like no other, providing the ultimate challenge for athletes to tackle. Its natural complexities continue to push engineers to design the right tools for athletes to perform in the most breathtaking of sites. From mountains to sea, valleys to rivers, tundra to jungle, there is always a sport to be practiced, and a sight to behold.",
      "In this collection of photographs I take on the life-long dream of mine of exploring nature and attempting the sports practiced in such sceneries. With me, I bring a small LOMO LC-A film camera, the tools required, friends, and a desire to capture my experience through a set of photographs. I focus on capturing the nature around us, the fun there is to be had, and the incredible sites that allow us to experience the sport.",
      "Bouldering, an outdoor form of climbing that centers on climbing boulders without any safety systems other than a crash pad. Bouldering is a team sport. A sport created and maintained by the climbing community itself, as climbers rate and share the boulders they climb and the routes they find with the community to compile a book. A book that allows members of the community to find and experience their first ascent on such routes as well. The goal is not to climb atop the boulder, but to use or find the most creative way to do so. A single boulder can be home to dozens of routes. Some routes are easy, others are yet to be topped. It is all about body control, technique, some strength, but most importantly will, perseverance, and a support system that makes you feel comfortable while you push past your fears and known limits. It is about community, about sharing an experience with friends, about exploring and enjoying the nature around you, but mostly, about allowing your inner child to say -- “I can climb that!”",
    ],
  },
  {
    slug: "mtb",
    label: "mountain biking",
    title: "come with me! - mountain biking",
    subtitle: "2023",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136023/mtb_awoltf.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS4QLZkjtoi_8q5TqPr28IStOq48gLrgWHuV2vRaITloD9oBQcA_Av_66VJsakaA8Z9iUvrzRqCV435/pub?gid=0&single=true&output=csv",
    description: [
      "Nature is, has been, and will always be the main stage for sport. Its magnificent features are like no other, providing the ultimate challenge for athletes to tackle. Its natural complexities continue to push engineers to design the right tools for athletes to perform in the most breathtaking of sites. From mountains to sea, valleys to rivers, tundra to jungle, there is always a sport to be practiced, and a sight to behold.",
      "In this collection of photographs I take on the life-long dream of mine of exploring nature and attempting the sports practiced in such sceneries. With me, I bring a small LOMO LC-A film camera, the tools required, friends, and a desire to capture my experience through a set of photographs. I focus on capturing the nature around us, the fun there is to be had, and the incredible sites that allow us to experience the sport.",
      "Mountain biking is scary. Moreso, it is easily one of the most physical sports I have ever done. All you need is a mountain bike and a helmet, though I definitely recommend bringing water, a camera, and a multi-tool in case of any mechanical issues with the bike. Riding through the Carolina North Forest single track trails is like a roller coaster, only you are in charge of avoiding trees, rocks, and roots. You generate all the power, you choose the safest (or fastest) line, and go. It comes so fast, there is no room for doubt. Once you doubt, you are putting yourself at risk of falling, as for mountain bikers going slow equals a higher chance of falling. It is like road biking in the way you want to go fast, and like bouldering in the sense that makes you think -- “I can do that!” It is a rush of adrenaline the entire time, and for some, like me, there is nothing better.",
    ],
  },
  {
    slug: "biking",
    label: "biking adventures",
    title: "biking adventures",
    subtitle: "always",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136019/film-biking_hlbzpe.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTDmDrSln6a1a8JP9QFa8XYqKtZJvw98EGrv8sGWn03FUU8jY9V3c4VfQywF1evjKbDKFhM7X0QymrX/pub?gid=0&single=true&output=csv",
    description: [
      "This collection consists of images I take during the many misc. biking adventures I go on with my friends and family.",
    ],
  },
  {
    slug: "st-simon",
    label: "st. simon's island trip",
    title: "a trip to st. simon's island, georgia",
    subtitle: "April 2024",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136025/stsimon_yaqo0d.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vToLkbZRozOqy0MeQ9us3oPLWSi6FQEz2p9SfmKs-6fuXTotxM0u-NvyNzkFQwc0Pzeb_f8iSyCFdZo/pub?gid=0&single=true&output=csv",
    description: [],
  },
  {
    slug: "friends",
    label: "friends",
    title: "friends!",
    subtitle: "always",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718138266/film-friends_w4pger.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSBsRrAc62HE8ZgeG6JI_iI2jF_75QIwmRSSKCcXOMHjVzEY2rtm1-wAclw5nfScpugjqiP90nKAU_R/pub?gid=0&single=true&output=csv",
    description: [],
  },
  {
    slug: "sf",
    label: "san francisco",
    title: "san francisco",
    subtitle: "sometimes",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1732231574/R1-09443-0037_o3e2fj.jpg",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRESf2sZQjR2jGpfKhzdKlBfOxU3l64pKyC81FHaWPc9dUIgCuBXQ67qCVDP7nGz7qL_9q8L9ldYj94/pub?gid=0&single=true&output=csv",
    description: [],
  },
  {
    slug: "climbing",
    label: "climbing",
    title: "climbing adventures",
    subtitle: "always",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1732231372/R1-09445-0022_fwlrqy.jpg",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS3H51QyLSqUdwNfpWoALNw_8LikbfvR0HQpC85wGTX_L5bwE5TBZvsdnbBEjvYIP0gYEpUHbRz7uxJ/pub?gid=0&single=true&output=csv",
    description: [
      "This collection consists of the color film images I take during the many misc. climbing adventures I go on with my friends",
    ],
  },
  {
    slug: "bw-climbing",
    label: "bw climbing",
    title: "climbing adventures in black and white",
    subtitle: "always",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1732231447/R1-09568-0024_sconfq.jpg",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ0zH6RKPVw1MtMbQpZsTFeo0LG4XiVgZ2IF3REA0eRW2QdtGyX5vCgaD70Wilnjk5jpJHSV-8-zrXX/pub?gid=0&single=true&output=csv",
    description: [
      "This collection consists of the black and white film images I take during the many misc. climbing adventures I go on with my friends",
    ],
  },
  ],
  digital: [
  {
    slug: "climbing",
    label: "climbing",
    title: "climbing adventures",
    subtitle: "always",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136018/climbing_ceujsw.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS30uq14M4zoSvChXaaYimMW9U-XdXj87uX_0H1xKOqrAZEshEZZs0MLB7IsUzOsX_HB1oDS_RT1zqZ/pub?gid=0&single=true&output=csv",
    description: [
      "This collection consists of images I take during the many misc. climbing adventures I go on with my friends.",
    ],
  },
  {
    slug: "biking-adventures",
    label: "biking adventures",
    title: "biking adventures",
    subtitle: "always",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136017/binking_adv_wvlov1.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTxW_NyTf9cmJ37kfgkk6E4vDT5mqgKNrfux65gWI7wpqtUuG9VD3USt9aZQY_qjQzCZSzC4zMxi-ea/pub?gid=0&single=true&output=csv",
    description: [
      "This collection consists of images I take during the many misc. biking adventures I go on with my friends.",
    ],
  },
  {
    slug: "yosemite",
    label: "yosemite valley theme park",
    title: "yosemite valley theme park",
    subtitle: "2022",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136025/yvtp_kdfbrj.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQnKye1KJwspU_bbE6FH2YuSF7LQYJKxbpViDfTxT0XYEiyK_mi6dWjxfLYNiZcwHkHlx7DJCOmBMm2/pub?gid=0&single=true&output=csv",
    description: [
      "This is a collection of images I took when visiting Yosemite in the summer of 2022. Not only did I witness some of the most beautiful sights I will ever see, I also witnessed a park that resembles more a theme park than a national park. Taken aback by the amount of people, trash, cars, and more, I decided to put together this collection of images that capture that 'theme park' feel about the Yosemite Valley.",
    ],
  },
  {
    slug: "graduation",
    label: "graduation",
    title: "graduation",
    subtitle: "2022-2024",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136020/grad_c9ra1i.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTymNQc2Yr9GYxMaEie6uHWG6NnFhEvTlcV42iq2rRZbLHrupmyMMgLoXGhsY2YzVGDYTC1Ue2cRMsg/pub?gid=0&single=true&output=csv",
    description: [
      "These are just some of my favorite photos I have taken during the various graduation photoshoots I have been a part of.",
    ],
  },
  {
    slug: "in-conversation",
    label: "the town: in conversation with daniel shea",
    title: "the town: in conversation with daniel shea",
    subtitle: "2023",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136020/icwr_u9vnny.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTDPy0d0p2-PvR1Pu2RCfEAS3tt_fMr8iJLQOS74pvB6k2VSukyD67afz7dNVrmbNmmgBhrlvx-DLaV/pub?gid=0&single=true&output=csv",
    description: [
      "The Town is a collection of images taken in the Town of Chapel Hill, a small town I have come to know and love. Inspired by the work and ideas of Daniel Shea, I explore everything from construction to animals in only 10 photographs in both black and white and color images. The idea for this project came when reading one of Daniel's interviews on Frieze on one of his collections about New York City. In it, there is a lot of black and white, as well as hints of pastel colors in images, and sometimes even repetitively stamping a subject onto the image. Daniel is clearly in love with the city, like a portrait photographer with its muse.",
      "The Town of Chapel Hill has been my home for 3 years now. I wanted to show a few things that often go unnoticed, like the coal plant or a small bunny. I also wanted to portray the things that we do notice, like the endless construction and remodeling of countless buildings and roads. The images include various different aspects of Chapel Hill, but definitely not all of them. Daniel finds there is something beautiful in a vast, big city like New York, however, I find that a similar beauty can be found in a small town, especially Chapel Hill. I hope you enjoy looking at them as much as I enjoyed making them.",
    ],
  },
  {
    slug: "kt",
    label: "kt.",
    title: "kt.",
    subtitle: "2023",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136021/kt_j9nz7z.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSJAmCrHEDT6MyV__0ulK2SrITIBVAnd1FxRBrpUn5OrpX13FAPJCFyT6EKCMbOco83eNBCki4vacnj/pub?gid=0&single=true&output=csv",
    description: [
      "Put simply, 'kt' is a collection of portraits of Katie. In this collection of photographs, I hope to capture kt’s beauty, talent, passion, joy, and some of the little things that remind me of kt. She is one full of surprises and so much love to give. A talented ballerina with an immense passion for dance. A friend, companion and jokester. This collection is just a glimpse of kt, as capturing it all deemed too impossible a task.",
    ],
  },
  {
    slug: "friends",
    label: "friends",
    title: "friends.",
    subtitle: "always",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136019/digital_friends_vsuw35.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vST5hnMVFwjzmU7DToFWq8GnD85wCcOi4mxOXBpe_KZEl7Tr-hb_lmU66E-Z50PWCxn4KX8DLS932t1/pub?gid=0&single=true&output=csv",
    description: [],
  },
  {
    slug: "scuba",
    label: "scuba diving",
    title: "a scuba diving trip in the florida keys",
    subtitle: "2023",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136024/scuba_zylfdk.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQJTPR28ZkKCQkAvch5ORh2aB8p7nsgTGlVvWaRAMC6Sl2IoaaFkdxPzoAr2Nq2UmhtHZ9g3bgMbzmb/pub?gid=0&single=true&output=csv",
    description: [
      "These are some of the digital images I took on a scuba diving trip with my family in Isla Morada, FL. The underwater images were taken with a GoPro camera.",
    ],
  },
  {
    slug: "night",
    label: "3 friends, a bike, lights, and a kimono",
    title: "3 friends, a bike, lights, and a kimono",
    subtitle: "2023",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1718136023/night_rftgi3.png",
    sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTQvUaFqr5CKGqP_kD0V1UqYoWrqCMjw-Dv01M1r7PvYzu2pjnKFmsPFofWVIFb7iGgXQQSxO-IVibl/pub?gid=0&single=true&output=csv",
    description: [
      "'3 friends, a bike, lights and a kimono' is a series of photographs that depict the outcome of giving 3 friends, a bike, lights, a kimono, and a camera. The photographs all use long exposure to create 'cool' lighting patterns with LED lights mounted on the rear wheel of a bike. As we experimented more and more with the lights on the bike wheel, numerous ideas came to us. These are just some of the ideas we had, but I believe they show the vast range in the variety of different photographs that can be taken when you give 3 friends, a bike, lights and a kimono.",
    ],
  },
  ],
};

export function isMedium(value: string | undefined): value is Medium {
  return value === "film" || value === "digital";
}

export function findGallery(medium: string | undefined, slug: string | undefined) {
  if (!isMedium(medium)) return undefined;
  return galleries[medium].find((g) => g.slug === slug);
}
