//packdata.js
// Cache-busted via a ?v=N query string on every reference to this file (script tags
// and `import ... from './packdata.js?v=N'` in calculator.js, advanced-calculator.js,
// splash.js, value-guide.js). Bump N in ALL of those spots whenever this file's data
// changes, so the CDN's 4-hour static-asset cache can't serve a stale copy.

export const packs = {
  "Blizzard": {
    price: 25,
    png: "/media/packs/blizzard.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/blizzard.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/blizzard.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/blizzard.4e4b8c00.png",
    bg: "radial-gradient(circle, rgb(255 255 255) 0%, rgb(80 172 225) 100%)",
    color: "#2E86AB",
    blooks: [
      {
        name: "Snow Globe",
        rarity: "Uncommon",
        dropRate: 14.5
      },
      {
        name: "Holiday Gift",
        rarity: "Uncommon",
        dropRate: 14.5
      },
      {
        name: "Hot Chocolate",
        rarity: "Uncommon",
        dropRate: 14.5
      },
      {
        name: "Holiday Wreath",
        rarity: "Uncommon",
        dropRate: 14.5
      },
      {
        name: "Stocking",
        rarity: "Uncommon",
        dropRate: 14.5
      },
      {
        name: "Gingerbread Man",
        rarity: "Rare",
        dropRate: 5.55
      },
      {
        name: "Gingerbread House",
        rarity: "Rare",
        dropRate: 5.55
      },
      {
        name: "Reindeer",
        rarity: "Rare",
        dropRate: 5.55
      },
      {
        name: "Santa's Sleigh",
        rarity: "Rare",
        dropRate: 5.55
      },
      {
        name: "Snowman",
        rarity: "Epic",
        dropRate: 4.25
      },
      {
        name: "Santa Claus",
        rarity: "Legendary",
        dropRate: 1
      },
      {
        name: "Ice Elf",
        rarity: "Chroma",
        dropRate: 0.05
      }
    ],
    extraBlooks: [
      {
        name: "Santa Claws",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2023",
        value: 90000,
        blookScore: 40
      },
      {
        name: "Cookies Combo",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2023",
        value: 130000,
        blookScore: 40
      },
      {
        name: "Chilly Flamingo",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2023",
        value: 180000,
        blookScore: 40
      },
      {
        name: "Snowy Bush Monster",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2023",
        value: 205000,
        blookScore: 40
      },
      {
        name: "Nutcracker Koala",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2023",
        value: 850000,
        blookScore: 40,
        sellPrice: 350
      },
      {
        name: "Hamsta Claus",
        rarity: "Mystical",
        type: "Event",
        source: "Contest of Candy 2023",
        value: 13000000,
        blookScore: 40
      },
      {
        name: "Frost Wreath",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2020-2021",
        value: 120000
      },
      {
        name: "Tropical Globe",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2020-2021",
        value: 140000
      },
      {
        name: "London Snow Globe",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2022",
        value: 90000
      },
      {
        name: "Japan Snow Globe",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2022",
        value: 90000
      },
      {
        name: "Egypt Snow Globe",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2022",
        value: 90000
      },
      {
        name: "Paris Snow Globe",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2022",
        value: 90000
      },
      {
        name: "New York Snow Globe",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2022",
        value: 90000
      },
      {
        name: "Blue Sweater Snowman",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2023",
        value: 70000
      },
      {
        name: "Red Sweater Snowman",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2023",
        value: 70000
      },
      {
        name: "Elf Sweater Snowman",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2023",
        value: 80000
      },
      {
        name: "Holiday Elf",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2024",
        value: 45000
      },
      {
        name: "Cozy Baby Penguin",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2024",
        value: 55000
      },
      {
        name: "Peppermint Bark",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2025",
        value: 35000
      },
      {
        name: "Chilly Chameleon",
        rarity: "Chroma",
        type: "Legacy",
        source: "Blizzard Pack 2025",
        value: 45000
      }
    ]
  },

  "Dog": {
    price: 25,
    png: "https://ac.blooket.com/blookassets/packs/dog.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/dog.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/dog.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/dog.fc009333.png",
    bg: "radial-gradient(circle, rgb(238, 145, 145) 0%, rgb(144, 23, 23) 100%)",
    color: "#e35513",
    blooks: [
            {
        name: "Jackrussell Terrier",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Chihuahua",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Yorkshire Terrier",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Poodle",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "German Shepherd",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Saint Bernard",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Golden Retriever",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Dalmatian",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Bloodhound",
        rarity: "Epic",
        dropRate: 3.57
      },
      {
        name: "Old English Sheepdog",
        rarity: "Legendary",
        dropRate: 0.4
      },
      {
        name: "Robot Dog",
        rarity: "Chroma",
        dropRate: 0.03
      }

    ]
  },
  
  "Breakfast": {
    price: 20,
    png: "/media/packs/breakfast.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/breakfast.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/breakfast.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/breakfast.e4f8fb09.png",
    bg: "radial-gradient(circle, rgb(255, 166, 95) 0%, rgb(193, 85, 35) 100%)",
    color: "#f3642c",
    blooks: [
      {
        name: "Toast",
        rarity: "Uncommon",
        dropRate: 12.5
      },
      {
        name: "Cereal",
        rarity: "Uncommon",
        dropRate: 12.5
      },
      {
        name: "Yogurt",
        rarity: "Uncommon",
        dropRate: 12.5
      },
      {
        name: "Breakfast Combo",
        rarity: "Uncommon",
        dropRate: 12.5
      },
      {
        name: "Orange Juice",
        rarity: "Uncommon",
        dropRate: 12.5
      },
      {
        name: "Milk",
        rarity: "Uncommon",
        dropRate: 12.5
      },
      {
        name: "Waffle",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "Pancakes",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "French Toast",
        rarity: "Epic",
        dropRate: 5
      },
      {
        name: "Pizza",
        rarity: "Epic",
        dropRate: 2
      }
    ],
  },

  "Wonderland": {
    price: 20,
    png: "/media/packs/wonderland.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/wonderland.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/wonderland.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/wonderland.6967ac2e.png",
    bg: "radial-gradient(circle, rgb(0, 170, 255) 0%, rgb(97, 32, 87) 100%)",
    color: "#8E44AD",
    blooks: [
      {
        name: "Two of Spades",
        rarity: "Uncommon",
        dropRate: 15.2
      },
      {
        name: "Eat Me",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Drink Me",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Alice",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Queen of Hearts",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Dormouse",
        rarity: "Rare",
        dropRate: 6.5
      },
      {
        name: "White Rabbit",
        rarity: "Rare",
        dropRate: 6.5
      },
      {
        name: "Cheshire Cat",
        rarity: "Rare",
        dropRate: 6.5
      },
      {
        name: "Caterpillar",
        rarity: "Epic",
        dropRate: 2.5
      },
      {
        name: "Mad Hatter",
        rarity: "Epic",
        dropRate: 2.5
      },
      {
        name: "King of Hearts",
        rarity: "Legendary",
        dropRate: 0.3
      }
    ],
    extraBlooks: [
      {
        name: "Wise Caterpillar",
        rarity: "Unique",
        type: "Event",
        value: 600,
        blookScore: 10
      },
    ]
  },

  "Medieval": {
    price: 20,
    png: "/media/packs/medieval.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/medieval.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/medieval.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/medieval.d834b8b7.png",
    bg: "radial-gradient(circle, rgb(200, 200, 200) 0%, rgb(110, 110, 110) 100%)",
    color: "#72818b",
    blooks: [
      {
        name: "Elf",
        rarity: "Uncommon",
        dropRate: 13.4
      },
      {
        name: "Witch",
        rarity: "Uncommon",
        dropRate: 13.4
      },
      {
        name: "Wizard",
        rarity: "Uncommon",
        dropRate: 13.4
      },
      {
        name: "Fairy",
        rarity: "Uncommon",
        dropRate: 13.4
      },
      {
        name: "Slime Monster",
        rarity: "Uncommon",
        dropRate: 13.4
      },
      {
        name: "Jester",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "Dragon",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "Queen",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "Unicorn",
        rarity: "Epic",
        dropRate: 5
      },
      {
        name: "King",
        rarity: "Legendary",
        dropRate: 1
      }
    ],
    extraBlooks: [
      {
        name: "Agent Owl",
        rarity: "Chroma",
        type: "Event",
        source: "Potions of Pix'ahlia",
        value: 400000,
        blookScore: 40
      },
      {
        name: "Master Elf",
        rarity: "Chroma",
        type: "Event",
        source: "Potions of Pix'ahlia",
        value: 700000,
        blookScore: 40,
        sellPrice: 350
      },
      {
        name: "Phantom King",
        rarity: "Mystical",
        type: "Event",
        source: "Potions of Pix'ahlia",
        value: 1000000,
        blookScore: 75
      },
    ]
  },

  "Space": {
    price: 20,
    png: "/media/packs/space.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/space.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/space.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/space.e9c6e377.png",
    bg: "radial-gradient(circle, rgb(28, 37, 156) 0%, rgb(7, 0, 40) 100%)",
    color: "#2d3383",
    blooks: [
      {
        name: "Earth",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Meteor",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Stars",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Alien",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Planet",
        rarity: "Rare",
        dropRate: 10
      },
      {
        name: "UFO",
        rarity: "Rare",
        dropRate: 10
      },
      {
        name: "Spaceship",
        rarity: "Epic",
        dropRate: 4.5
      },
      {
        name: "Astronaut",
        rarity: "Legendary",
        dropRate: 0.45
      },
      {
        name: "Painted Astronaut",
        rarity: "Chroma",
        dropRate: 0.05,
        isPainted: true
      }
    ],
    extraBlooks: [
      {
        name: "Cyan Astronaut",
        rarity: "Chroma",
        type: "Event",
        source: "Pokémon Are Cool",
        value: 3800000,
        blookScore: 40
      },
      {
        name: "Lime Astronaut",
        rarity: "Chroma",
        type: "Event",
        source: "Pokémon Are Cool",
        value: 6800000,
      },
      {
        name: "Rainbow Astronaut",
        rarity: "Mystical",
        type: "Event",
        source: "LUNCH",
        value: 1800000,
        blookScore: 75
      },
      {
        name: "Tim the Alien",
        rarity: "Mystical",
        type: "Event",
        source: "Pokémon Are Cool",
        value: 17000000,
        blookScore: 75
      },
      {
        name: "Purple Astronaut",
        rarity: "Chroma",
        unreleased: true
      },
      {
        name: "Blue Astronaut",
        rarity: "Chroma",
        unreleased: true
      },
    ],
  },

  "Bot": {
    price: 20,
    png: "/media/packs/bot.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/bot.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/bot.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/bot.0674daf4.png",
    bg: "radial-gradient(circle, rgb(51, 204, 51) 0%, rgb(45, 134, 89) 100%)",
    color: "#2D8659",
    blooks: [
      {
        name: "Lil Bot",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Lovely Bot",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Angry Bot",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Happy Bot",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Watson",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "Buddy Bot",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "Brainy Bot",
        rarity: "Epic",
        dropRate: 3.7
      },
      {
        name: "Mega Bot",
        rarity: "Legendary",
        dropRate: 0.3
      }
    ],
  },
 
  "Safari": {
    price: 20,
    png: "/media/packs/safari.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/safari.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/safari.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/safari.7297faf2.png",
    bg: "radial-gradient(circle, rgb(255, 219, 77) 0%, rgb(255, 102, 0) 100%)",
    color: "#ff8c00",
    blooks: [
      {
        name: "Panda",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Sloth",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Tenrec",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Flamingo",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Zebra",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Elephant",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Lemur",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Peacock",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Chameleon",
        rarity: "Epic",
        dropRate: 3.48
      },
      {
        name: "Lion",
        rarity: "Legendary",
        dropRate: 0.5
      },
      {
        name: "Rainbow Panda",
        rarity: "Chroma",
        dropRate: 0.02
      }
    ],
    extraBlooks: [
      {
        name: "White Peacock",
        rarity: "Chroma",
        type: "Event",
        source: "L.U.N.C.H",
        value: 320000,
        blookScore: 40
      },
      {
        name: "Tiger Zebra",
        rarity: "Chroma",
        type: "Event",
        source: "L.U.N.C.H",
        value: 650000,
        blookScore: 40
      },
    ]
  },

  "Aquatic": {
    price: 20,
    png: "/media/packs/aquatic.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/aquatic.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/aquatic.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/aquatic.f6ef5a28.png",
    bg: "radial-gradient(circle, rgb(0, 204, 255) 0%, rgb(0, 51, 204) 100%)",
    color: "#0074D9",
    blooks: [
      {
        name: "Old Boot",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Jellyfish",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Clownfish",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Frog",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Crab",
        rarity: "Uncommon",
        dropRate: 15
      },
      {
        name: "Pufferfish",
        rarity: "Rare",
        dropRate: 6.1
      },
      {
        name: "Blobfish",
        rarity: "Rare",
        dropRate: 6.1
      },
      {
        name: "Octopus",
        rarity: "Rare",
        dropRate: 6.1
      },
      {
        name: "Narwhal",
        rarity: "Epic",
        dropRate: 3
      },
      {
        name: "Dolphin",
        rarity: "Epic",
        dropRate: 3
      },
      {
        name: "Baby Shark",
        rarity: "Legendary",
        dropRate: 0.5
      },
      {
        name: "Megalodon",
        rarity: "Legendary",
        dropRate: 0.2,
        sellPrice: 250
      }
    ],
    extraBlooks: [
      {
        name: "Lemon Crab",
        rarity: "Chroma",
        unreleased: true
      },
      {
        name: "Poison Dart Frog",
        rarity: "Chroma",
        unreleased: true
      },
      {
        name: "Rainbow Narwhal",
        rarity: "Chroma",
        unreleased: true
      },
      {
        name: "Rainbow Jellyfish",
        rarity: "Chroma",
        unreleased: true
      },
      {
        name: "Blizzard Clownfish",
        rarity: "Chroma",
        unreleased: true
      },
      {
        name: "Donut Blobfish",
        rarity: "Chroma",
        unreleased: true
      },
      {
        name: "Crimson Octopus",
        rarity: "Chroma",
        unreleased: true
      },
    ]
  },

  "Dino": {
    price: 25,
    png: "/media/packs/dino.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/dino.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/dino.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/dino.088370f5.png",
    bg: "radial-gradient(circle, rgb(160, 189, 65) 0%, rgb(21, 59, 49) 100%)",
    color: "#2F5233",
    blooks: [
      {
        name: "Amber",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Dino Egg",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Dino Fossil",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Stegosaurus",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Velociraptor",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "Brontosaurus",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "Triceratops",
        rarity: "Epic",
        dropRate: 3.7
      },
      {
        name: "Tyrannosaurus Rex",
        rarity: "Legendary",
        dropRate: 0.3
      }
    ],
  },

  "Ice Monster": {
    price: 25,
    png: "/media/packs/icemonster.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/iceMonster.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/iceMonster.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/iceMonster.fc17f45b.png",
    bg: "radial-gradient(circle, rgb(29, 76, 94) 0%, rgb(0, 52, 73) 100%)",
    color: "#00abc9",
    blooks: [
      {
        name: "Ice Bat",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Ice Bug",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Ice Elemental",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Rock Monster",
        rarity: "Uncommon",
        dropRate: 19.5
      },
      {
        name: "Ding",
        rarity: "Rare",
        dropRate: 8.5,
      },
      {
        name: "Donk",
        rarity: "Rare",
        dropRate: 8.5
      },
      {
        name: "Bush Monster",
        rarity: "Epic",
        dropRate: 4.5
      },
      {
        name: "Yeti",
        rarity: "Legendary",
        dropRate: 0.35
      },
      {
        name: "Ice Slime",
        rarity: "Chroma",
        dropRate: 0.08
      },
      {
        name: "Frozen Fossil",
        rarity: "Chroma",
        dropRate: 0.05
      },
      {
        name: "Ice Crab",
        rarity: "Chroma",
        dropRate: 0.02
      }
    ],
  },

  "Outback": {
    price: 25,
    png: "/media/packs/outback.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/outback.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/outback.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/outback.eddad7a5.png",
    bg: "radial-gradient(circle, rgb(240, 137, 65) 0%, rgb(150, 66, 29) 100%)",
    color: "#A0522D",
    blooks: [
      {
        name: "Dingo",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Echidna",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Koala",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Kookaburra",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Platypus",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Joey",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Kangaroo",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Crocodile",
        rarity: "Epic",
        dropRate: 3.6
      },
      {
        name: "Sugar Glider",
        rarity: "Legendary",
        dropRate: 0.37
      },
      {
        name: "Teal Platypus",
        rarity: "Chroma",
        dropRate: 0.03
      }
    ],
  },

  "Pirate": {
    price: 25,
    png: "/media/packs/pirate.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/pirate.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/pirate.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/pirate.9aba6798.png",
    bg: "radial-gradient(circle, rgb(104, 219, 255) 0%, rgb(12, 153, 198) 100%)",
    color: "#8f150c",
    blooks: [
      {
        name: "Deckhand",
        rarity: "Uncommon",
        dropRate: 16
      },
      {
        name: "Buccaneer",
        rarity: "Uncommon",
        dropRate: 16
      },
      {
        name: "Swashbuckler",
        rarity: "Uncommon",
        dropRate: 16
      },
      {
        name: "Treasure Map",
        rarity: "Uncommon",
        dropRate: 16
      },
      {
        name: "Seagull",
        rarity: "Uncommon",
        dropRate: 16
      },
      {
        name: "Jolly Pirate",
        rarity: "Rare",
        dropRate: 8
      },
      {
        name: "Pirate Ship",
        rarity: "Rare",
        dropRate: 8
      },
      {
        name: "Kraken",
        rarity: "Epic",
        dropRate: 3.67
      },
      {
        name: "Captain Blackbeard",
        rarity: "Legendary",
        dropRate: 0.3
      },
      {
        name: "Pirate Pufferfish",
        rarity: "Chroma",
        dropRate: 0.03
      }
    ],
  },

  "Bug": {
    price: 25,
    png: "/media/packs/bug.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/bug.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/bug.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/bug.95b95e72.png",
    bg: "radial-gradient(circle, rgb(146, 181, 125) 0%, rgb(65, 96, 57) 100%)",
    color: "#4C7A3D",
    blooks: [
      {
        name: "Ant",
        rarity: "Uncommon",
        dropRate: 19.625
      },
      {
        name: "Rhino Beetle",
        rarity: "Uncommon",
        dropRate: 19.625
      },
      {
        name: "Ladybug",
        rarity: "Uncommon",
        dropRate: 19.625
      },
      {
        name: "Fly",
        rarity: "Uncommon",
        dropRate: 19.625
      },
      {
        name: "Worm",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "Bee",
        rarity: "Rare",
        dropRate: 9
      },
      {
        name: "Mantis",
        rarity: "Epic",
        dropRate: 2.97
      },
      {
        name: "Butterfly",
        rarity: "Legendary",
        dropRate: 0.5
      },
      {
        name: "Blue Butterfly",
        rarity: "Chroma",
        dropRate: 0.03
      }
    ],
  },

  "Lunch": {
    price: 25,
    png: "/media/packs/lunch.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/lunch.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/lunch.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/lunch.a5f8b142.png",
    bg: "radial-gradient(circle, rgb(195, 119, 212) 0%, rgb(119, 43, 136) 100%)",
    color: "#8E3B96",
    blooks: [
      {
        name: "Bananas",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Watermelon",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Cheese",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Doughnut",
        rarity: "Uncommon",
        dropRate: 18.75
      },
      {
        name: "Taco",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Bao",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Sushi",
        rarity: "Rare",
        dropRate: 7
      },
      {
        name: "Cheeseburger",
        rarity: "Epic",
        dropRate: 3.31
      },
      {
        name: "Sandwich",
        rarity: "Legendary",
        dropRate: 0.65
      },
      {
        name: "Half a Sandwich",
        rarity: "Chroma",
        dropRate: 0.04
      }
    ],
  },

  "Spooky": {
    price: 25,
    png: "/media/packs/spooky.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/spooky.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/spooky.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/spooky.67d38179.png",
    bg: "radial-gradient(#525252, #1A1A1A)",
    color: "#FF7518",
    blooks: [
      {
        name: "Pumpkin",
        rarity: "Uncommon",
        dropRate: 15.2
      },
      {
        name: "Swamp Monster",
        rarity: "Uncommon",
        dropRate: 15.2
      },
      {
        name: "Frankenstein",
        rarity: "Uncommon",
        dropRate: 15.2
      },
      {
        name: "Vampire",
        rarity: "Uncommon",
        dropRate: 15.2
      },
      {
        name: "Zombie",
        rarity: "Uncommon",
        dropRate: 15.2
      },
      {
        name: "Mummy",
        rarity: "Rare",
        dropRate: 4
      },
      {
        name: "Caramel Apple",
        rarity: "Rare",
        dropRate: 4
      },
      {
        name: "Candy Corn",
        rarity: "Rare",
        dropRate: 4
      },
      {
        name: "Crow",
        rarity: "Rare",
        dropRate: 4
      },
      {
        name: "Vampire Bat",
        rarity: "Rare",
        dropRate: 4
      },
      {
        name: "Werewolf",
        rarity: "Epic",
        dropRate: 1.65
      },
      {
        name: "Goo Monster",
        rarity: "Epic",
        dropRate: 1.65
      },
      {
        name: "Ghost",
        rarity: "Legendary",
        dropRate: 0.65
      },
      {
        name: "Spooky Moth",
        rarity: "Chroma",
        dropRate: 0.05,
      }
    ],
    extraBlooks: [
      {
        name: "Haunted Pumpkin",
        rarity: "Chroma",
        type: "Legacy",
        source: "Spooky Pack 2020-2021",
        value: 150000,
      },
      {
        name: "Pumpkin Cookie",
        rarity: "Chroma",
        type: "Legacy",
        source: "Spooky Pack 2022",
        value: 100000,
      },
      {
        name: "Ghost Cookie",
        rarity: "Chroma",
        type: "Legacy",
        source: "Spooky Pack 2022",
        value: 120000,
      },
      {
        name: "Green Gummy Bear",
        rarity: "Chroma",
        type: "Legacy",
        source: "Spooky Pack 2023/2024",
        value: 70000,
      },
      {
        name: "Red Gummy Bear",
        rarity: "Chroma",
        type: "Legacy",
        source: "Spooky Pack 2023/2024",
        value: 70000,
      },
      {
        name: "Blue Gummy Bear",
        rarity: "Chroma",
        type: "Legacy",
        source: "Spooky Pack 2023/2024",
        value: 70000,
      },
      {
        name: "Skeleton Fish",
        rarity: "Chroma",
        type: "Legacy",
        source: "Spooky Pack 2025",
        value: 50000,
      },
      {
        name: "Super Glider",
        rarity: "Chroma",
        type: "Legacy",
        source: "Spooky Pack 2025",
        value: 60000
      },
      {
        name: "Chick Chicken",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2022",
        value: 110000,
        blookScore: 40
      },
      {
        name: "Chicken Chick",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2022",
        value: 140000,
        blookScore: 40
      },
      {
        name: "Raccoon Bandit",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2022",
        value: 160000,
        blookScore: 40
      },
      {
        name: "Owl Sheriff",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2022",
        value: 175000,
        blookScore: 40
      },
      {
        name: "Vampire Frog",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2022",
        value: 200000,
        blookScore: 40
      },
      {
        name: "Anaconda Wizard",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2022",
        value: 780000,
        blookScore: 40
      },
      {
        name: "Pumpkin King",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2022",
        value: 180000,
        blookScore: 40
      },
      {
        name: "Spooky Pumpkin",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2021/2022",
        value: 550000,
        blookScore: 40
      },
      {
        name: "Spooky Mummy",
        rarity: "Chroma",
        type: "Event",
        source: "Contest of Candy 2020/2021/2022",
        value: 1800000,
        blookScore: 40
      },
      {
        name: "Spooky Ghost",
        rarity: "Mystical",
        type: "Event",
        source: "Contest of Candy 2020/2021/2022",
        value: 14200000,
        blookScore: 75
      },
    ]
  },

  "Autumn": {
    price: 25,
    png: "/media/packs/autumn.png",
    icon: "https://ac.blooket.com/blookassets/packs/icons/autumn.svg",
    background: "https://ac.blooket.com/blookassets/packs/backgrounds/autumn.svg",
    bottom: "https://ac.blooket.com/dashboard/86784c3d4c38fcd559c92f38fbadd7a160947de2/_next/static/media/autumn.01769c2d.png",
    bg: "radial-gradient(circle, #e9b91c 0%, #be471b 100%)",
    color: "#C1650E",
    blooks: [
      {
        name: "Black Bear",
        rarity: "Uncommon",
        dropRate: 15.6
      },
      {
        name: "Pumpkin Pie",
        rarity: "Uncommon",
        dropRate: 15.6
      },
      {
        name: "Chipmunk",
        rarity: "Uncommon",
        dropRate: 15.6
      },
      {
        name: "Cornucopia",
        rarity: "Uncommon",
        dropRate: 15.6
      },
      {
        name: "Scarecrow",
        rarity: "Uncommon",
        dropRate: 15.6
      },
      {
        name: "Autumn Cat",
        rarity: "Rare",
        dropRate: 6
      },
      {
        name: "Pumpkin Puppy",
        rarity: "Rare",
        dropRate: 6
      },
      {
        name: "Red Squirrel",
        rarity: "Rare",
        dropRate: 6
      },
      {
        name: "Autumn Crow",
        rarity: "Epic",
        dropRate: 2.95
      },
      {
        name: "Turkey",
        rarity: "Legendary",
        dropRate: 1
      },
      {
        name: "Pumpkin Spice Latte",
        rarity: "Chroma",
        dropRate: 0.05
      }
    ],
    extraBlooks: [
      {
        name: "Golden Pumpkin Pie",
        rarity: "Chroma",
        type: "Legacy",
        source: "Autumn Pack 2024",
        value: 50000
      },
      {
        name: "Goldfinch",
        rarity: "Chroma",
        type: "Legacy",
        source: "Autumn Pack 2025",
        value: 40000
      }
    ],
  }
}

export const extraPacks = {
  "Lovely": {
    png: "/media/packs/lovely.png",
    bg: "radial-gradient(circle, rgb(255, 168, 228) 0%, rgb(225, 80, 174) 100%)",
    color: "#D6368F",
    blooks: [
      {
        name: "Lovely Frog",
        rarity: "Chroma",
        type: "Seasonal",
        source: "Lovely Pack",
        value: 750,
        blookScore: 25
      },
      {
        name: "Lovely Planet",
        rarity: "Chroma",
        type: "Seasonal",
        source: "Lovely Pack",
        value: 650,
        blookScore: 25
      },
      {
        name: "Lovely Peacock",
        rarity: "Chroma",
        type: "Seasonal",
        source: "Lovely Pack",
        value: 600,
        blookScore: 25
      },
      {
        name: "Lovely Fox",
        rarity: "Chroma",
        type: "Seasonal",
        source: "Lovely Pack",
        value: 550,
        blookScore: 25,
        sellPrice: 200
      },
      {
        name: "Lovely Rabbit",
        rarity: "Chroma",
        type: "Seasonal",
        source: "Lovely Pack",
        value: 550,
        blookScore: 25,
        sellPrice: 200
      },
      {
        name: "Lovely Hedgehogs",
        rarity: "Chroma",
        type: "Seasonal",
        source: "Lovely Pack",
        value: 500,
        blookScore: 25,
        sellPrice: 200
      }
    ],
  },
  "Lucky": {
    png: "/media/packs/lucky.png",
    bg: "radial-gradient(circle, rgb(133, 255, 182) 0%, rgb(26, 143, 71) 100%)",
    color: "#1E8449",
    blooks: [
      {
        name: "Lucky Frog",
        rarity: "Chroma",
        type: "Seasonal",
        value: 750,
        blookScore: 25
      },
      {
        name: "Lucky Hamster",
        rarity: "Chroma",
        type: "Seasonal",
        value: 650,
        blookScore: 25
      },
      {
        name: "Leprechaun",
        rarity: "Chroma",
        type: "Seasonal",
        value: 600,
        blookScore: 25
      },
      {
        name: "Lucky Bee",
        rarity: "Chroma",
        type: "Seasonal",
        value: 550,
        blookScore: 25
      },
      {
        name: "Lucky Cat",
        rarity: "Chroma",
        type: "Seasonal",
        value: 550,
        blookScore: 25
      }
    ],
  },
  "Spring": {
    png: "/media/packs/spring.png",
    bg: "radial-gradient(circle, rgb(253, 255, 150) 0%, rgb(240, 136, 186) 100%)",
    color: "#D6588F",
    blooks: [
      {
        name: "Spring Frog",
        rarity: "Chroma",
        type: "Seasonal",
        value: 800,
        blookScore: 25
      },
      {
        name: "Chocolate Rabbit",
        rarity: "Chroma",
        type: "Seasonal",
        value: 700,
        blookScore: 25
      },
      {
        name: "Spring Rabbit",
        rarity: "Chroma",
        type: "Seasonal",
        value: 650,
        blookScore: 25
      },
      {
        name: "Spring Deer",
        rarity: "Chroma",
        type: "Seasonal",
        value: 550,
        blookScore: 25
      },
      {
        name: "Spring Dragon",
        rarity: "Chroma",
        type: "Seasonal",
        value: 550,
        blookScore: 25
      },
    ],
  },
  "Miscellaneous": {
    png: "/media/packs/miscellaneous.png",
    bg: "radial-gradient(circle, rgb(65, 223, 255) 0%, rgb(194, 80, 225) 100%)",
    color: "#A64AC9",
    blooks: [
      {
        name: "Party Pig",
        rarity: "Chroma",
        type: "Exclusive",
        value: 2100000,
        blookScore: 40,
        sellPrice: 350
      },
      {
        name: "Fuego",
        rarity: "Unique",
        type: "Exclusive",
        value: 2500,
        blookScore: 25,
        sellPrice: 300
      },
      {
        name: "Wise Owl",
        rarity: "Unique",
        type: "Exclusive",
        value: 400000,
        blookScore: 40
      }
    ]
  }
}

export const legacyPacks = {
  "Spooky": {
    2021: {
      "Pumpkin": 18.5,
      "Swamp Monster": 18.5,
      "Frankenstein": 18.5,
      "Vampire": 18.5,
      "Zombie": 10.15,
      "Mummy": 10.15,
      "Werewolf": 5,
      "Ghost": 0.65,
      "Haunted Pumpkin": 0.05
    },
    2022: {
      "Pumpkin": 18.5,
      "Swamp Monster": 18.5,
      "Frankenstein": 18.5,
      "Vampire": 18.5,
      "Zombie": 6.7,
      "Mummy": 6.7,
      "Caramel Apple": 6.7,
      "Werewolf": 5.2,
      "Ghost": 0.65,
      "Pumpkin Cookie": 0.03,
      "Ghost Cookie": 0.02
    },
    2023: {
      "Pumpkin": 19,
      "Swamp Monster": 19,
      "Frankenstein": 19,
      "Vampire": 19,
      "Zombie": 5,
      "Mummy": 5,
      "Caramel Apple": 5,
      "Werewolf": 3.29,
      "Ghost": 0.65,
      "Red Gummy Bear": 0.02,
      "Blue Gummy Bear": 0.02,
      "Green Gummy Bear": 0.02,
    },
    2024: {
      "Pumpkin": 19,
      "Swamp Monster": 19,
      "Frankenstein": 19,
      "Vampire": 19,
      "Zombie": 4,
      "Mummy": 4,
      "Caramel Apple": 4,
      "Candy Corn": 4,
      "Crow": 4,
      "Werewolf": 3.29,
      "Ghost": 0.65,
      "Red Gummy Bear": 0.02,
      "Blue Gummy Bear": 0.02,
      "Green Gummy Bear": 0.02,
    },
    2025: {
      "Pumpkin": 15.2,
      "Swamp Monster": 15.2,
      "Frankenstein": 15.2,
      "Vampire": 15.2,
      "Zombie": 15.2,
      "Mummy": 4,
      "Caramel Apple": 4,
      "Candy Corn": 4,
      "Crow": 4,
      "Vampire Bat": 4,
      "Werewolf": 3.29,
      "Ghost": 0.65,
      "Skeleton Fish": 0.04,
      "Super Glider": 0.02
    },
    2026: {
      "Pumpkin": 15.2,
      "Swamp Monster": 15.2,
      "Frankenstein": 15.2,
      "Vampire": 15.2,
      "Zombie": 15.2,
      "Mummy": 4,
      "Caramel Apple": 4,
      "Candy Corn": 4,
      "Crow": 4,
      "Vampire Bat": 4,
      "Werewolf": 1.65,
      "Goo Monster": 1.65,
      "Ghost": 0.65,
      "Spooky Moth": 0.05
    }
  },
  "Autumn": {
    2024: {
      "Black Bear": 19.5,
      "Pumpkin Pie": 19.5,
      "Chipmunk": 19.5,
      "Cornucopia": 19.5,
      "Autumn Cat": 9,
      "Pumpkin Puppy": 9,
      "Autumn Crow": 2.95,
      "Turkey": 1,
      "Golden Pumpkin Pie": 0.05
    },
    2025: {
      "Black Bear": 19.5,
      "Pumpkin Pie": 19.5,
      "Chipmunk": 19.5,
      "Cornucopia": 19.5,
      "Autumn Cat": 6,
      "Pumpkin Puppy": 6,
      "Red Squirrel": 6,
      "Autumn Crow": 2.95,
      "Turkey": 1,
      "Goldfinch": 0.05
    },
  },
  "Blizzard": {
    2021: {
      "Snow Globe": 17.75,
      "Holiday Gift": 17.75,
      "Hot Chocolate": 17.75,
      "Holiday Wreath": 17.75,
      "Gingerbread Man": 11,
      "Gingerbread House": 11,
      "Snowman": 5.9,
      "Santa Claus": 1.05,
      "Frost Wreath": 0.03,
      "Tropical Globe": 0.02
    },
    2022: {
      "Snow Globe": 14.5,
      "Holiday Gift": 14.5,
      "Hot Chocolate": 14.5,
      "Holiday Wreath": 14.5,
      "Stocking": 14.5,
      "Gingerbread Man": 7.1,
      "Gingerbread House": 7.1,
      "Reindeer": 7.1,
      "Snowman": 5.15,
      "Santa Claus": 1,
      "London Snow Globe": 0.05
    },
    2023: {
      "Snow Globe": 14.5,
      "Holiday Gift": 14.5,
      "Hot Chocolate": 14.5,
      "Holiday Wreath": 14.5,
      "Stocking": 14.5,
      "Gingerbread Man": 7.1,
      "Gingerbread House": 7.1,
      "Reindeer": 7.1,
      "Snowman": 5.15,
      "Santa Claus": 1,
      "Red Sweater Snowman": 0.02,
      "Blue Sweater Snowman": 0.02,
      "Elf Sweater Snowman": 0.01
    },
    2024: {
      "Snow Globe": 14.5,
      "Holiday Gift": 14.5,
      "Hot Chocolate": 14.5,
      "Holiday Wreath": 14.5,
      "Stocking": 14.5,
      "Gingerbread Man": 7.1,
      "Gingerbread House": 7.1,
      "Reindeer": 7.1,
      "Snowman": 5.15,
      "Santa Claus": 1,
      "Holiday Elf": 0.03,
      "Cozy Baby Penguin": 0.02
    },
    2025: {
      "Snow Globe": 14.5,
      "Holiday Gift": 14.5,
      "Hot Chocolate": 14.5,
      "Holiday Wreath": 14.5,
      "Stocking": 14.5,
      "Gingerbread Man": 5.55,
      "Gingerbread House": 5.55,
      "Reindeer": 5.55,
      "Santa's Sleigh": 5.55,
      "Snowman": 4.25,
      "Santa Claus": 1,
      "Peppermint Bark": 0.03,
      "Chilly Chameleon": 0.02
    },
  }
}

export const freeBlooks = {
  "Farm": ["Chick", "Chicken", "Cow", "Goat", "Horse", "Pig", "Sheep", "Duck", "Alpaca"],
  "Pet": ["Dog", "Cat", "Rabbit", "Goldfish", "Hamster", "Turtle", "Kitten", "Puppy"],
  "Forest Animal": ["Bear", "Moose", "Fox", "Raccoon", "Squirrel", "Owl", "Hedgehog", "Deer", "Wolf", "Beaver"],
  "Tropical Animal": ["Tiger", "Orangutan", "Cockatoo", "Parrot", "Anaconda", "Jaguar", "Macaw", "Toucan", "Panther", "Capuchin", "Gorilla", "Hippo", "Rhino", "Giraffe"],
  "Arctic Animal": ["Snowy Owl", "Polar Bear", "Arctic Fox", "Baby Penguin", "Penguin", "Arctic Hare", "Seal", "Walrus"]
}

export const raritySellPrices = {
  Uncommon: 5,
  Rare: 20,
  Epic: 75,
  Legendary: 200,
  Chroma: 300,
  Mystical: 1000,
  Unique: 500
};

export const blookScores = {
  Uncommon: 5,
  Rare: 10,
  Epic: 20,
  Legendary: 35,
  Chroma: 50,
  Mystical: 75,
  Unique: 25
}

export const packOrder = [
  "Medieval",
  "Wonderland",
  "Breakfast",
  "Space",
  "Bot",
  "Aquatic",
  "Safari",
  "Dino",
  "Ice Monster",
  "Outback",
  "Pirate",
  "Bug",
  "Lunch",
  "Dog",
  "Spooky",
  "Autumn",
  "Blizzard"
]

export const blookScoreTiers = {
  0: "/media/badges/bronze1.svg",
  100: "/media/badges/bronze2.svg",
  200: "/media/badges/bronze3.svg",
  350: "/media/badges/silver1.svg",
  500: "/media/badges/silver2.svg",
  650: "/media/badges/silver3.svg",
  850: "/media/badges/gold1.svg",
  1050: "/media/badges/gold2.svg",
  1250: "/media/badges/gold3.svg",
  1550: "/media/badges/platinum1.svg",
  1850: "/media/badges/platinum2.svg",
  2150: "/media/badges/platinum3.svg",
  2400: "/media/badges/diamond1.svg",
  2750: "/media/badges/diamond2.svg",
  3100: "/media/badges/diamond3.svg"
}

// blooks whose art file on Blooket's CDN isn't named after the blook. the one list for the
// whole site: everything builds art URLs through blookSvgUrl() below (Blookle's catalog too,
// via blook-guess scripts/build-catalog.ts)
const urlMap = {
  capuchin: "capuchinmonkey",
  ding: "dink",
  caramelapple: "caramelapple2",
  eatme: "eat",
  drinkme: "drink"
};

const colorMap = {
  1: "Pink",
  2: "Yellow",
  3: "Black",
  4: "Orange",
  5: "Red",
  6: "Brown",
  0: "Green"
};

export const rarityImgs = {
  common: "https://ac.blooket.com/dashboard/4e10e84779aaa361fd4310c02366e37ebee7b60d/_next/static/media/common.38546a9e.svg",
  uncommon: "https://ac.blooket.com/dashboard/4e10e84779aaa361fd4310c02366e37ebee7b60d/_next/static/media/uncommon.2b8463be.svg",
  rare: "https://ac.blooket.com/dashboard/4e10e84779aaa361fd4310c02366e37ebee7b60d/_next/static/media/rare.efca39f2.svg",
  epic: "https://ac.blooket.com/dashboard/4e10e84779aaa361fd4310c02366e37ebee7b60d/_next/static/media/epic.7f15d3ac.svg",
  legendary: "https://ac.blooket.com/dashboard/4e10e84779aaa361fd4310c02366e37ebee7b60d/_next/static/media/legendary.864a3830.svg",
  chroma: "https://ac.blooket.com/dashboard/4e10e84779aaa361fd4310c02366e37ebee7b60d/_next/static/media/chroma.2f1bc592.svg",
  unique: "https://ac.blooket.com/dashboard/4e10e84779aaa361fd4310c02366e37ebee7b60d/_next/static/media/unique.8a843b99.svg",
  mystical: "https://ac.blooket.com/dashboard/4e10e84779aaa361fd4310c02366e37ebee7b60d/_next/static/media/mystical.ad0d7147.svg"
};

const day = new Date().getDay();
const astronautColor = colorMap[day];

// a blook's market art. urlMap is keyed by the stripped name ("eatme"), and its values are
// used as-is so they can contain digits ("caramelapple2"). exported for blooks that aren't in
// a pack's current `blooks` list (e.g. the Pack Opener's legacy seasonal packs)
export function blookSvgUrl(name) {
  const slug = name.trim().toLowerCase().replace(/[^a-z]/g, "");
  return `https://ac.blooket.com/marketassets/blooks/${urlMap[slug] || slug}.svg`;
}

Object.entries(packs).forEach(([packName, pack]) => {

  pack.blooks = pack.blooks.map(originalBlook => {

    const isPaintedAstronaut =
      packName === "Space" &&
      originalBlook.name === "Painted Astronaut";

    const name = isPaintedAstronaut
      ? `${astronautColor} Astronaut`
      : originalBlook.name;

    const svg = isPaintedAstronaut
      ? `https://ac.blooket.com/marketassets/blooks/${astronautColor.toLowerCase()}astronaut.svg`
      : blookSvgUrl(originalBlook.name);

    return {
      ...originalBlook,
      name,
      displayName: name,
      pack: packName,
      sellPrice: originalBlook.sellPrice ?? raritySellPrices[originalBlook.rarity],
      svg
    };
  });

});

export const allBlooks = Object.values(packs)
  .flatMap(pack => pack.blooks);

export const blookByName = Object.fromEntries(
  allBlooks.map(blook => [blook.name, blook])
);

export const packStats = Object.entries(packs).map(
  ([packName, packInfo]) => {

    const totalDropRate = packInfo.blooks.reduce(
      (sum, b) => sum + b.dropRate,
      0
    );

    const averageSellPrice = packInfo.blooks.reduce((sum, b) => {
      const probability = b.dropRate / totalDropRate;
      return sum + b.sellPrice * probability;
    }, 0);

    return {
      name: packName,
      price: packInfo.price,
      averageSellPrice
    };
  }
);

console.log(packStats);