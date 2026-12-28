import { REGIONS } from "./regions";
import { ROUTE_VIDEOS } from "./videos/routes";

//// Potential future additions
// Vancouver:
// Burnaby: sprott @ hwy 1
// SFU:
// UBC:
// Richmond: south dyke; ...and around steveston
// YVR:
// New Westminster:
// North Vancouver (city):
// North Vancouver (district): dollarton; mt seymour;
// West Vancouver: spirit trail alt.?; ...more
// Surrey: scott rd; serpentine; timbers; fraser hwy;
// Delta:

export const ROUTES = {
  first2nd: {
    name: "1st/2nd St",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643961],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.first2ndEb,
          westbound: ROUTE_VIDEOS.first2ndWb,
        },
      },
      {
        name: "Connection to Bewicke Greenway via Mosquito Creek",
        videos: {
          eastbound: ROUTE_VIDEOS.nvOperationsCenter,
        },
      },
    ],
    notes:
      "Flat, lots of cars. The painted lane portion is sometimes right beside parked cars, sometimes beside the curb.",
  },
  third: {
    name: "3rd",
    regions: [REGIONS.vancouver],
    osmRelations: [11036159],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.thirdEb,
          westbound: ROUTE_VIDEOS.thirdWb,
        },
      },
    ],
    notes: "Quiet and mostly flat. Lots of stop signs.",
  },
  thirdNv: {
    name: "3rd St",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643970],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.thirdNvEb,
          westbound: ROUTE_VIDEOS.thirdNvWb,
        },
      },
    ],
    notes:
      "Extremely steep hill at the east end, lots of cars. Eastbound shared lane portion is a downhill bus/bike-only lane. The painted lanes are beside the curb (no parked cars). Between Saint Davids Ave and Queensbury Ave, the north side has a lot of partially built separated lanes, but also painted lanes on the right of parked cars.",
  },
  fourth: {
    name: "4th",
    regions: [REGIONS.vancouver],
    osmRelations: [17378286],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.fourthEb,
          westbound: ROUTE_VIDEOS.fourthWb,
        },
      },
    ],
    notes:
      "Steep hill with an awkward transition at the west end. Some cars. The lane abruptly disappears a few times which is dangerous. The painted lanes are often beside parked cars, though not eastbound east of NW Marine.",
  },
  fourthNV: {
    name: "4th St",
    regions: [REGIONS.northVancouver],
    osmRelations: [2236818],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.fourthNVEb,
          westbound: ROUTE_VIDEOS.fourthNVWb,
        },
      },
    ],
    notes:
      "Quiet-ish street with steep hill at the east end. No traffic calming.",
  },
  tenth: {
    name: "10th",
    regions: [REGIONS.vancouver],
    osmRelations: [160978],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.tenthEb,
          westbound: ROUTE_VIDEOS.tenthWb,
        },
      },
    ],
    notes:
      "Quiet street with some small hills. Configuration at Arbutus has improved since filming. Traffic light is being added at 10th & Victoria early 2025.",
  },
  fourteenth: {
    name: "14th",
    regions: [REGIONS.vancouver],
    osmRelations: [9133278],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.fourteenth26Eb,
        },
      },
      {
        name: "Original Alder <-> Prince Edward",
        videos: {
          eastbound: ROUTE_VIDEOS.fourteenthEb,
          westbound: ROUTE_VIDEOS.fourteenthWb,
        },
      },
      {
        name: "2024 Extension to Arbutus Greenway",
        videos: {
          westbound: ROUTE_VIDEOS.fourteenthExtWb,
        },
      },
    ],
    notes: "Quiet but narrow at times. Extended west from Alder in late 2024.",
  },
  fourteenthGap: {
    name: "14th Ave Gap",
    isGap: true,
    regions: [REGIONS.vancouver],
    osmRelations: [19580831],
    legs: [{ videos: { westbound: ROUTE_VIDEOS.fourteenthGapWb } }],
    notes:
      "The city intends to fill this gap eventually, but the exact route is not clear. You cannot cross Knight St at 14th. Using/crossing Kingsway is uncomfortable, but you can time the lights to do it when traffic isn't moving; or use 15th Ave and St George St, but you'll have to dismount briefly going eastbound.",
  },
  fifteenth: {
    name: "15th St",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643959],
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.fifteenthEb } }],
    notes: "Flat, but traffic volumes can get uncomfortably high at times.",
  },
  sixteenth: {
    name: "16th Ave",
    regions: [REGIONS.ubc],
    osmRelations: [14923629],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.sixteenthEb,
          westbound: ROUTE_VIDEOS.sixteenthWb,
        },
      },
    ],
    notes:
      "Mostly flat with few intersections but lots of cars. The painted lanes in the east half are right beside parked cars. Can continue on the road at roundabouts but the intention is to use the sidewalks. Awkward to turn left onto Marine Dr at the west end.",
  },
  seventeenthNv: {
    name: "17th St",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643960],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.seventeenthEb,
          westbound: ROUTE_VIDEOS.seventeenthWb,
        },
      },
    ],
    notes:
      "Gentle hills. A wide road with lane markings, but usually not too busy. Extended east to the new Crosscut Bridge in 2026.",
  },
  twentySecond: {
    name: "22nd Ave",
    regions: [REGIONS.vancouver],
    osmRelations: [1657484],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.twentySecondEb,
          westbound: ROUTE_VIDEOS.twentySecondWb,
        },
      },
    ],
    notes:
      "Hills and lots of cars. One of the worst bike routes in the city, and doesn't have proper connections at either end. The painted lanes are beside parked cars.",
  },
  twentySeventh29th: {
    name: "27th St/29th St",
    regions: [REGIONS.northVancouver],
    osmRelations: [6408293, 6408285],
    legs: [
      {
        videos: {
          westbound: ROUTE_VIDEOS.twentySeventh29thWb,
        },
      },
    ],
    notes: "A steady uphill followed by a steady downhill.",
  },
  twentyNinth: {
    name: "29th",
    regions: [REGIONS.vancouver],
    osmRelations: [1203320],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.twentyNinthEb,
          westbound: ROUTE_VIDEOS.twentyNinthWb,
        },
      },
    ],
    notes:
      "A big dip in the middle around Valley/Yew with steep hills. The west end doesn't have enough traffic calming but the rest is quiet. The westbound painted lane through Hillcrest is beside parked cars; eastbound is not.",
  },
  fortyFifth: {
    name: "45th",
    regions: [REGIONS.vancouver],
    osmRelations: [1618776],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.fortyFifthEb,
          westbound: ROUTE_VIDEOS.fortyFifthWb,
        },
      },
    ],
    notes:
      "Mostly quiet streets, with some hills. Easy to miss some the turns. For some reason, the east end is at Nanaimo St, even though 45th Ave continues to be a (different) bike route (Ridgeway) until Boundary Rd.",
  },
  sixtySeventh: {
    name: "67th",
    regions: [REGIONS.vancouver],
    osmRelations: [1620916],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.sixtySeventhEb,
          westbound: ROUTE_VIDEOS.sixtySeventhPlusWb,
        },
      },
    ],
    notes:
      "Flat. No traffic calming, can get very very busy with cars. The crossing at Granville was improved in 2026.",
  },
  acadia: {
    name: "Acadia Rd",
    regions: [REGIONS.ubc],
    osmRelations: [14919564],
    legs: [
      {
        videos: {
          southbound: ROUTE_VIDEOS.acadiaSb,
        },
      },
    ],
    notes:
      "Flat and quiet, besides the part north of Chancellor Blvd which is a hill. There appears to be a shared use path beside the road south of University Blvd, but it's not marked as such. There's no signage or indication that any of this is a bike route besides some online UBC maps.",
  },
  adanac: {
    name: "Adanac",
    regions: [REGIONS.vancouver],
    osmRelations: [161175],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.adanacEb,
          westbound: ROUTE_VIDEOS.adanacWb,
        },
      },
    ],
    notes:
      "Lots of hills towards the east. Between Rupert and Boundary can get very busy with cars (but separated bike lanes are planned here for 2026), the rest is traffic calmed.",
  },
  agnes: {
    name: "Agnes St",
    regions: [REGIONS.newWestminster],
    osmRelations: [18549856],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.agnesEb,
          westbound: ROUTE_VIDEOS.agnesWb,
        },
      },
    ],
    notes:
      "Relatively flat and quiet. The city plans on adding a similar route up Seventh St.",
  },
  agronomy: {
    name: "Agronomy Rd/Toronto Rd",
    shortName: "Agronomy/Toronto",
    regions: [REGIONS.ubc],
    osmRelations: [14906525, 14923619, 14923616],
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.agronomyEb } }],
    notes:
      "Flat and relatively quiet. It's easy to miss the turn onto Western Pkwy.",
  },
  alberni: {
    name: "Alberni St",
    regions: [REGIONS.vancouver],
    osmRelations: [1620207],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.alberniEb,
          westbound: ROUTE_VIDEOS.alberniWb,
        },
      },
    ],
    notes:
      "Flat. The east half is often completely full of cars. The west half is very quiet since it's a dead-end for cars. The eastbound painted lane is beside parked cars; westbound mostly is not.",
  },
  alder: {
    name: "Alder",
    regions: [REGIONS.vancouver],
    osmRelations: [9133279],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.alderNb,
          southbound: ROUTE_VIDEOS.alderSb,
        },
      },
    ],
    notes: "Quiet-ish. The north half is quite steep.",
  },
  alderbridge: {
    name: "Alderbridge Way Path",
    shortName: "Alderbridge Path",
    regions: [REGIONS.richmond],
    osmRelations: [18540931],
    legs: [{ videos: { westbound: ROUTE_VIDEOS.alderbridgeWb } }],
    notes:
      "Very flat. For some reason there's a short gap right in the middle which is just a narrow muddy desire path. Lots of pedestrians using the west portion.",
  },
  alexander: {
    name: "Alexander",
    regions: [REGIONS.vancouver],
    osmRelations: [8377556],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.alexanderEb,
          westbound: ROUTE_VIDEOS.alexanderWb,
        },
      },
    ],
    notes:
      "Flat-ish. A wide street, so cars often go very fast. The connection with Carrall can be confusing.",
  },
  alexFraserBridge: {
    name: "Alex Fraser Bridge",
    regions: [REGIONS.richmond, REGIONS.delta],
    osmRelations: [19354182],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.alexFraserNb,
          southbound: ROUTE_VIDEOS.alexFraserSb,
        },
      },
      {
        name: "Underneath the south end",
        videos: {
          eastbound: ROUTE_VIDEOS.alexFraserUnder,
        },
      },
    ],
    notes:
      "The bridge sidewalk has a lot of obstacles, and the bridge itself is very high. The connections on the north/west end are a bit confusing.",
  },
  alpha: {
    name: "Alpha Ave",
    regions: [REGIONS.burnaby],
    osmRelations: [18762028],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.alphaNb,
          southbound: ROUTE_VIDEOS.alphaSb,
        },
      },
    ],
    notes:
      "New in 2025. A short shared use path on a gentle hill. It crosses a few driveways.",
  },
  arbutusGreenway: {
    name: "Arbutus Greenway",
    regions: [REGIONS.vancouver],
    osmRelations: [11062413],
    legs: [
      { videos: { northbound: ROUTE_VIDEOS.arbutusGreenwayNb } },
      {
        name: "Connecting with Granville Connector through Burrard Slopes Park",
        videos: {
          northbound: ROUTE_VIDEOS.granvilleConnectorFirPathNb,
          southbound: ROUTE_VIDEOS.granvilleConnectorFirPathSb,
        },
      },
      {
        name: "Fir St connection with Granville Connector",
        videos: { southbound: ROUTE_VIDEOS.granvilleConnectorFirSb },
      },
    ],
    notes:
      "A former railway. Not very flat, but the hills at either end are very gradual. The King Edward intersection was upgraded in late 2024. The city plans to upgrade the 41st intersection next. The portion at Broadway is closed until around 2026 due to subway construction.",
  },
  arthurLaingBridge: {
    name: "Arthur Laing Bridge",
    // shortName: "Arthur Laing B.",
    regions: [REGIONS.vancouver, REGIONS.richmond],
    osmRelations: [18549656],
    legs: [
      {
        name: "Via west ramps",
        videos: {
          northbound: ROUTE_VIDEOS.arthurLaingNb,
          southbound: ROUTE_VIDEOS.arthurLaingSb,
        },
      },
      {
        name: "Via east ramps",
        videos: {
          southbound: ROUTE_VIDEOS.arthurLaingOakSb,
        },
      },
    ],
    notes:
      "Very uncomfortable, especially when it's windy. And it only connects to SW Marine in Vancouver which is even worse. The ends of both sets of ramps on the north end are quite terrible.",
  },
  balaclava: {
    name: "Balaclava",
    regions: [REGIONS.vancouver],
    osmRelations: [164329],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.balaclavaNb,
          southbound: ROUTE_VIDEOS.balaclavaSb,
        },
      },
    ],
    notes:
      "Steep at times, with several turns which are easy to miss. The north end has way too many stop signs.",
  },
  barnet: {
    name: "Barnet Hwy",
    regions: [REGIONS.burnaby, REGIONS.portMoody],
    osmRelations: [3108351],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.barnetEb,
          westbound: ROUTE_VIDEOS.barnetWb,
        },
      },
    ],
    notes:
      "Some hills. Next to high-speed traffic, but the shoulder tends to be quite wide.",
  },
  bcParkway: {
    name: "BC Parkway",
    regions: [
      REGIONS.vancouver,
      REGIONS.burnaby,
      REGIONS.newWestminster,
      REGIONS.surrey,
    ],
    osmRelations: [164401], // confusing
    legs: [
      {
        name: "Vancouver",
        videos: {
          eastbound: ROUTE_VIDEOS.bcParkwayVancouverEb,
          westbound: ROUTE_VIDEOS.bcParkwayVancouverWb,
        },
      },
      {
        name: "29th Ave Station: Alternate Westbound Route",
        videos: { westbound: ROUTE_VIDEOS.bcParkway29thStation },
      },
      {
        name: "Burnaby",
        videos: {
          eastbound: ROUTE_VIDEOS.bcParkwayBurnabyEb,
          westbound: ROUTE_VIDEOS.bcParkwayBurnabyWb,
        },
      },
      {
        name: "New Westminster (including old Pattullo Bridge)",
        videos: {
          eastbound: ROUTE_VIDEOS.bcParkwayNWEb,
          westbound: ROUTE_VIDEOS.bcParkwayNWWb,
        },
      },
      {
        name: "22nd St Station: Alternate Route",
        videos: { eastbound: ROUTE_VIDEOS.bcParkway22ndStation },
      },
      {
        name: 'Quayside: Alternate "Scenic" Route',
        videos: {
          eastbound: ROUTE_VIDEOS.bcParkwayQuaysideScenicEb,
          westbound: ROUTE_VIDEOS.bcParkwayQuaysideScenicWb,
        },
      },
      {
        name: "stal̕əw̓asəm (Riverview) Bridge",
        videos: {
          // northbound: ROUTE_VIDEOS.stalewasemEastNb, // refilm
          southbound: ROUTE_VIDEOS.stalewasemWestSb,
        },
      },
      {
        name: "Pattullo Bridge [Now Closed]",
        videos: {
          northbound: ROUTE_VIDEOS.pattulloNb,
          southbound: ROUTE_VIDEOS.pattulloSb,
        },
      },
      {
        name: "Surrey (including old Pattullo Bridge)",
        videos: {
          eastbound: ROUTE_VIDEOS.bcParkwaySurreyEb,
          westbound: ROUTE_VIDEOS.bcParkwaySurreyWb,
        },
      },
    ],
    notes:
      "The quality varies a lot. There are lots of hills. Burnaby is planning on upgrading several sections. New Westminster upgraded the Stewardson portion in 2025. The east end in Surrey can be quite bad, and it's not well-signed so it's not clear where the route ends. The Pattullo bridge was the worst, but it's now closed and has been replaced by the stal̕əw̓asəm (Riverview) Bridge as of 2026, which is much better but still flawed.",
  },
  beatty: {
    name: "Beatty St",
    regions: [REGIONS.vancouver],
    osmRelations: [1620208],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.beattyNb26,
          southbound: ROUTE_VIDEOS.beattySb26,
        },
      },
      {
        name: "Before 2026 upgrade around Robson",
        videos: {
          northbound: ROUTE_VIDEOS.beattyNb,
          southbound: ROUTE_VIDEOS.beattySb,
        },
      },
    ],
    notes:
      "The south end is a hill. It's protected, but often that protection is flimsy posts. The city upgraded a portion of it in early 2026, to be a proper separated bike lane.",
  },
  bellevue: {
    name: "Bellevue Ave",
    regions: [REGIONS.westVancouver],
    osmRelations: [11737899], // needs improving
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.bellevueEb,
          westbound: ROUTE_VIDEOS.bellevueWb,
        },
      },
    ],
    notes:
      "The east end is flat and has a lot of traffic and all-way stops. The west end is quiet, but quite narrow and with some minor hills.",
  },
  bewickeGreenway: {
    name: "Bewicke Greenway",
    regions: [REGIONS.northVancouver],
    osmRelations: [5824899],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.bewickeNb,
          southbound: ROUTE_VIDEOS.bewickeSb,
        },
      },
      {
        name: "Connection from 2nd St via Mosquito Creek",
        videos: {
          eastbound: ROUTE_VIDEOS.nvOperationsCenter,
        },
      },
    ],
    notes:
      "A nice mostly flat shared use path, but the 2 intersections at the north end take forever to cross.",
  },
  bigBendPath: {
    name: "Big Bend Path",
    regions: [REGIONS.burnaby],
    osmRelations: [],
    legs: [
      { videos: { southbound: ROUTE_VIDEOS.bigBendSb } },
      {
        name: "Trapp Ave Alternate Branch",
        videos: { eastbound: ROUTE_VIDEOS.bigBendTrappEb },
      },
    ],
    notes:
      "Very flat. The path briefly disappears at the train track crossing at Marine and North Fraser.",
  },
  blanca: {
    name: "Blanca St",
    regions: [REGIONS.vancouver],
    osmRelations: [15342615],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.blancaNb,
          southbound: ROUTE_VIDEOS.blancaSb,
        },
      },
    ],
    notes:
      "A flat, wide, fast street. But there is rarely much traffic. The southbound painted lane is beside the curb.",
  },
  boundary: {
    name: "Boundary Trail",
    regions: [REGIONS.newWestminster],
    osmRelations: [18549848],
    legs: [{ videos: { southbound: ROUTE_VIDEOS.boundaryTrailSb } }],
    notes:
      "Very flat. It's not clear how far north the trail extends; it becomes covered in vines and looks abandoned.",
  },
  boyd: {
    name: "Boyd St",
    regions: [REGIONS.newWestminster],
    osmRelations: [3898584],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.boydEb26,
          westbound: ROUTE_VIDEOS.boydWb26,
        },
      },
      {
        name: "Before rebuild between Howes St & Queensborough Bridge",
        videos: {
          eastbound: ROUTE_VIDEOS.boydEb,
          westbound: ROUTE_VIDEOS.boydWb,
        },
      },
    ],
    notes:
      "Very flat. The painted lanes are mostly beside the curb. Traveling east is a bit awkward past the Queensborough Bridge as you either need to uncomfortably share the road, or briefly switch to the left side MUP then switch back (or possibly use the 'other' Boyd St). Considering using the MUP on the north side for the entire way instead.",
  },
  boydTrail: {
    name: "Boyd St Trail",
    regions: [REGIONS.newWestminster],
    osmRelations: [3898584],
    legs: [
      {
        videos: {
          westbound: ROUTE_VIDEOS.boydTrailWb26,
        },
      },
      {
        name: "Before rebuild between Howes St & Queensborough Bridge",
        videos: {
          westbound: ROUTE_VIDEOS.boydTrailWb,
        },
      },
    ],
    notes:
      "Very flat. A nice alternative to the road. The missing section between Howes St & the Queensborough Bridge was completed in early 2026.",
  },
  bridgeportTrail: {
    name: "Bridgeport Trail",
    regions: [REGIONS.richmond],
    osmRelations: [18545478],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.bridgeportTrailEb,
          westbound: ROUTE_VIDEOS.bridgeportTrailWb,
        },
      },
    ],
    notes:
      "Very flat. Can be a bit narrow at times. Lots of bunnies. Not very useful since it doesn't connect to anything.",
  },
  broadwayBurnaby: {
    name: "Broadway (Burnaby)",
    regions: [REGIONS.burnaby],
    osmRelations: [],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.broadwayBurnabyEb,
          westbound: ROUTE_VIDEOS.broadwayBurnabyWb,
        },
      },
    ],
    notes:
      "A MUP which connects to nothing at the west end and leaves you on a busy road. Fairly steep valley at Eagle Creek (at the east end).",
  },
  brunetteFraser: {
    name: "Brunette Fraser Regional Greenway",
    shortName: "Brunette Fraser Gr.",
    regions: [REGIONS.burnaby, REGIONS.newWestminster],
    osmRelations: [2658946],
    legs: [
      { videos: { southbound: ROUTE_VIDEOS.brunetteFraserSb } },
      {
        name: "Connection to CVG at Cumberland",
        videos: { eastbound: ROUTE_VIDEOS.cumberlandSappertonLandingEb },
      },
    ],
    notes:
      "The signage for this route is very lacking. Its almost impossible to follow without taking a wrong turn. Lots of steep hills. The south end is a dead-end, but eventually it will hopefully continue to Quayside.",
  },
  burnaby: {
    name: "Burnaby",
    regions: [REGIONS.vancouver],
    osmRelations: [12025633],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.burnabyEb,
          westbound: ROUTE_VIDEOS.burnabyWb,
        },
      },
    ],
    notes:
      "The west is a gradual hill. Too many stop signs. Should be extended all the way to Beach Ave.",
  },
  burnabyLakeOverpass: {
    name: "Burnaby Lake Overpass",
    shortName: "Burnaby L. Overpass",
    regions: [REGIONS.burnaby],
    osmRelations: [],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.burnabyLakeOverpassNb,
          southbound: ROUTE_VIDEOS.burnabyLakeOverpassSb,
        },
      },
    ],
    notes: "New as of April 2026. Relatively flat.",
  },
  burnabyMtnPkwy: {
    name: "Burnaby Mountain Parkway",
    shortName: "Burnaby Mtn Pkwy",
    regions: [REGIONS.burnaby],
    osmRelations: [3070990],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.burnabyMtnEb,
          westbound: ROUTE_VIDEOS.burnabyMtnWb,
        },
      },
    ],
    notes:
      "Very steep and beside fast traffic. Better to use the adjacent shared use path, but unfortunately that only exists for the top half of the route (though the city plans to extend it all the way down), and does not allow you to cross Gaglardi directly.",
  },
  burnabyMtnUrbanTrail: {
    name: "Burnaby Mountain Urban Trail",
    shortName: "Burnaby Mtn Trail",
    regions: [REGIONS.burnaby],
    osmRelations: [277225],
    legs: [
      {
        videos: { northbound: ROUTE_VIDEOS.burnabyMtnUrbanTrailNb },
      },
    ],
    notes:
      "A gradual climb/descent roughly along the southwest edge of Burnaby Mountain.",
  },
  burrard: {
    name: "Burrard St",
    regions: [REGIONS.vancouver],
    osmRelations: [1675375],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.burrardNb,
          southbound: ROUTE_VIDEOS.burrardSb,
        },
      },
      {
        name: "Seaside Connection via Bridge",
        videos: {
          northbound: ROUTE_VIDEOS.burrardBridgeNb,
          southbound: ROUTE_VIDEOS.burrardBridgeSb,
        },
      },
    ],
    notes:
      "Steep in Kits and when entering downtown. Most useful for crossing the bridge. In Kits, Cypress is better. Downtown, Hornby is better. The painted lane in Kits is beside the curb; downtown, it's beside parked cars.",
  },
  bute: {
    name: "Bute",
    regions: [REGIONS.vancouver],
    osmRelations: [13704578],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.buteNb,
          southbound: ROUTE_VIDEOS.buteSb,
        },
      },
    ],
    notes:
      "Flat with lots of traffic calming. The city intends to extend this all the way to the water at both ends and make it a greenway; those parts will be significantly steeper. The pedestrianized plaza at Robson was upgraded in December 2025.",
  },
  byrneCreek: {
    name: "Byrne Creek Urban Trail",
    shortName: "Byrne Creek Trail",
    regions: [REGIONS.burnaby],
    osmRelations: [2588964],
    legs: [
      { videos: { westbound: ROUTE_VIDEOS.byrneCreekWb } },
      {
        name: "Connection with BC Parkway via Southridge Dr MUP",
        videos: {
          westbound: ROUTE_VIDEOS.southridgeWb,
        },
      },
      {
        name: "Connection with BC Parkway via Mission Ave/Taylor Park MUP",
        videos: {
          southbound: ROUTE_VIDEOS.taylorParkSb,
        },
      },
    ],
    notes:
      "A hill. Unfortunately this doesn't quite connect to Glenlyon Urban Trail at the south end. The path continues, but it's hardly suitable for a bike.",
  },
  cambie: {
    name: "Cambie St",
    regions: [REGIONS.vancouver],
    osmRelations: [1657277],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.cambieNb,
          southbound: ROUTE_VIDEOS.cambieSb,
        },
      },
      {
        name: "Connection with Ontario via 42nd Ave",
        videos: { eastbound: ROUTE_VIDEOS.fortySecondEb },
      },
    ],
    notes:
      "A big hill. Mostly a painted lane between parked cars and fast-moving traffic. The section around Little Mountain is (very) slowly becoming fully separated.",
  },
  cambieGastown: {
    name: "Cambie St (Gastown)",
    shortName: "Cambie (Gastown)",
    regions: [REGIONS.vancouver],
    osmRelations: [18153798],
    isOneWay: true,
    legs: [
      {
        videos: { northbound: ROUTE_VIDEOS.cambieGastownNb },
      },
    ],
    notes: "A one-way, downhill route to Gastown.",
  },
  cambieBridge: {
    name: "Cambie Bridge",
    regions: [REGIONS.vancouver],
    osmRelations: [4832929],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.cambieBridgeSmitheNb,
          southbound: ROUTE_VIDEOS.cambieBridgeNelsonSb,
        },
      },
      {
        name: "Seawall to Seawall",
        videos: {
          northbound: ROUTE_VIDEOS.cambieBridgeNb,
          southbound: ROUTE_VIDEOS.cambieBridgeSb,
        },
      },
    ],
    notes:
      "Surprisingly flat. There are a ton of connections at both ends, and it can be hard to pick/follow the one you want. The northbound side is shared with pedestrians.",
  },
  canadaLine: {
    name: "Canada Line Path",
    regions: [REGIONS.vancouver, REGIONS.richmond],
    osmRelations: [2781661, 2781664, 2781661],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.canadaLineNb,
          southbound: ROUTE_VIDEOS.canadaLineSb,
        },
      },
      {
        name: "North Arm Bridge",
        videos: {
          northbound: ROUTE_VIDEOS.northArmBridgeNb,
          southbound: ROUTE_VIDEOS.northArmBridgeSb,
        },
      },
      {
        name: "River Dr Path",
        videos: { eastbound: ROUTE_VIDEOS.riverDrPathEb },
      },
    ],
    notes:
      "Follows the Canada Line (kind of) over, and on either side of, the Fraser River north arm. The portion at Kent, on the north side of the bridge, is terrible. Besides that, quite good.",
  },
  capilano: {
    name: "Capilano Rd",
    isIncomplete: true,
    regions: [REGIONS.northVancouver],
    osmRelations: [5824763],
    legs: [{ videos: {} }],
    notes:
      "A long steep hill up to Grouse Mountain. Unfortunately the painted lane frequently disappears. It extends north of the Trans-Canada Highway, but I have not mapped that. For the mapped portion, the painted lanes are beside the curb.",
  },
  cardero: {
    name: "Cardero",
    regions: [REGIONS.vancouver],
    osmRelations: [964263],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.carderoNb,
          southbound: ROUTE_VIDEOS.carderoSb,
        },
      },
    ],
    notes:
      "Moderate hill at each end. The north end is very busy with cars and desperately needs improving. The rest is quite good.",
  },
  cariboo: {
    name: "Cariboo",
    regions: [REGIONS.burnaby],
    osmRelations: [2585130],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.caribooNb,
          southbound: ROUTE_VIDEOS.caribooSb,
        },
      },
    ],
    notes:
      "Going southbound, it's extremely easy to miss any of the turns. The painted lanes are beside the curb. The north end is a steep hill.",
  },
  carnarvon: {
    name: "Carnarvon St",
    regions: [REGIONS.newWestminster],
    osmRelations: [18612412],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.carnarvonEb,
          westbound: ROUTE_VIDEOS.carnarvonWb,
        },
      },
    ],
    notes:
      "A gradual hill connecting to New Westminster station on the Expo line. The west half is just a busy car road.",
  },
  carrall: {
    name: "Carrall",
    regions: [REGIONS.vancouver],
    osmRelations: [1618772],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.carrallNb,
          southbound: ROUTE_VIDEOS.carrallSb,
        },
      },
    ],
    notes:
      "Very flat. One of the first protected bike routes to be built in Vancouver. Unfortunately, it was poorly designed and you often have cars blocking the 'protected' lane.",
  },
  cassiar: {
    name: "Cassiar",
    regions: [REGIONS.vancouver],
    osmRelations: [161188],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.cassiarNb,
          southbound: ROUTE_VIDEOS.cassiarSb,
        },
      },
    ],
    notes:
      "Flat-ish. Crossing Hastings is not great; technically you must dismount (nobody does).",
  },
  caulfeild: {
    name: "Caulfeild",
    regions: [REGIONS.westVancouver],
    osmRelations: [11737899],
    legs: [
      {
        name: "West branch",
        videos: { northbound: ROUTE_VIDEOS.caulfeildWestNb },
      },
      {
        name: "East branch",
        videos: { southbound: ROUTE_VIDEOS.caulfeildEastSb },
      },
    ],
    notes: "Steep winding hills with roads intended for cars.",
  },
  centralParkPerimeterTrail: {
    name: "Central Park Perimeter Trail",
    shortName: "Central Park Perim.",
    regions: [REGIONS.burnaby],
    osmRelations: [17488381],
    legs: [
      {
        videos: { clockwise: ROUTE_VIDEOS.centralParkPerimeterTrailCw },
      },
    ],
    notes:
      "A flat shared use path. Unfortunately, it's right beside 2 very unpleasant roads - Imperial and Boundary - filled with noisy cars.",
  },
  centralValleyGreenway: {
    name: "Central Valley Greenway",
    shortName: "Central Valley Gr.",
    regions: [REGIONS.vancouver, REGIONS.burnaby, REGIONS.newWestminster],
    osmRelations: [164037],
    legs: [
      {
        name: "Vancouver",
        videos: {
          eastbound: ROUTE_VIDEOS.centralValleyVancouverEb,
          westbound: ROUTE_VIDEOS.centralValleyVancouverWb,
        },
      },
      {
        name: "Broadway & Victoria Dr: Alternate Route",
        videos: { eastbound: ROUTE_VIDEOS.centralValleyVancouverEbAlt },
      },
      {
        name: "Burnaby",
        videos: {
          eastbound: ROUTE_VIDEOS.centralValleyBurnabyEb,
          westbound: ROUTE_VIDEOS.centralValleyBurnabyWb,
        },
      },
      {
        name: "New Westminster",
        videos: {
          northbound: ROUTE_VIDEOS.centralValleyNWNb,
          southbound: ROUTE_VIDEOS.centralValleyNWSb,
        },
      },
    ],
    notes:
      "Mostly flat through Vancouver and Burnaby, but New Westminster has lots of hills. The path near Burnaby Lake was paved late 2024. Improvements along E Columbia St and Sherbrooke St were finished in early 2025. The route has an annoying unnecessary steep detour at Cumberland St.",
  },
  champlainHeightsGap: {
    name: "Champlain Heights Gap",
    isGap: true,
    regions: [REGIONS.vancouver],
    osmRelations: [],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.champlainHeightsGapEb,
          westbound: ROUTE_VIDEOS.champlainHeightsGapWb,
        },
      },
    ],
    notes:
      "A critical gap between Masumi Mitsui Greenway and Rumble St Urban Trail. You can stick to the road, or take some more direct paths, but it's unclear whether bikes are technically allowed on those paths.",
  },
  chancellor: {
    name: "Chancellor Blvd",
    regions: [REGIONS.ubc],
    osmRelations: [14956280],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.chancellorEb,
          westbound: ROUTE_VIDEOS.chancellorWb,
        },
      },
    ],
    notes:
      "Some gradual hills and fast cars. The painted lanes are beside the curb. Accessing the path at Tasmania Cr can be confusing as it's not well signed.",
  },
  chesterfield: {
    name: "Chesterfield Ave",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643964],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.chesterfieldNb,
          southbound: ROUTE_VIDEOS.chesterfieldSb,
        },
      },
    ],
    notes:
      "The south part is very steep, the north part is relatively flat. Lots of cars. At the north end a sign says to continue via 23rd St, but 24th St is much better for going west to Jones.",
  },
  chilco: {
    name: "Chilco",
    regions: [REGIONS.vancouver],
    osmRelations: [964262],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.chilcoNb,
          southbound: ROUTE_VIDEOS.chilcoSb,
        },
      },
    ],
    notes: "A steep hill at the north end. Quiet with much traffic calming.",
  },
  columbia: {
    name: "Columbia",
    regions: [REGIONS.vancouver],
    osmRelations: [1657354],
    legs: [{ videos: { northbound: ROUTE_VIDEOS.columbiaNb } }],
    notes:
      "A wide industrial road which is not clearly marked as a bike route, nor very useful given Ontario and Yukon nearby.",
  },
  comoxHelmcken: {
    name: "Comox Helmcken",
    regions: [REGIONS.vancouver],
    osmRelations: [1657426],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.comoxHelmckenEb,
          westbound: ROUTE_VIDEOS.comoxHelmckenWb,
        },
      },
    ],
    notes:
      "Some steep hills, relatively little traffic. The city intends to extend it down Helmcken to False Creek, but that might be decades away.",
  },
  cprTrail: {
    name: "CPR Trail",
    regions: [REGIONS.pittMeadows],
    osmRelations: [1538414, 2561854],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.cprTrailEb,
          westbound: ROUTE_VIDEOS.cprTrailWb,
        },
      },
    ],
    notes: "Very flat. The north section at Kennedy Rd isn't as good.",
  },
  crabappleRidge: {
    name: "Crabapple Ridge",
    regions: [REGIONS.richmond],
    osmRelations: [2781667],
    legs: [{ videos: { southbound: ROUTE_VIDEOS.crabappleSb } }],
    notes:
      "Very flat, and also very hard to follow the almost 30 turns you need to make. The indirectness adds about 2km of distance. It's not entirely clear where the route ends in Steveston.",
  },
  crosscutBridge: {
    name: "Crosscut Bridge",
    regions: [REGIONS.northVancouver],
    osmRelations: [],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.crosscutBridgeNb,
          southbound: ROUTE_VIDEOS.crosscutBridgeSb,
        },
      },
    ],
    notes:
      "A new highway overpass as of August 2026 - a much better alternative to the Lynn Valley Rd underpass.",
  },
  crosstownRichmond: {
    name: "Crosstown",
    regions: [REGIONS.richmond],
    osmRelations: [17485046],
    legs: [{ videos: { westbound: ROUTE_VIDEOS.crosstownRichmondWb } }],
    notes:
      "Very flat, but lots of turns so easy to get lost. The only reasonable route it connects to is Railway Greenway.",
  },
  crosstownNewWestminster: {
    name: "Crosstown Greenway",
    shortName: "Crosstown Gr.",
    regions: [REGIONS.newWestminster],
    osmRelations: [154063],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.crosstownNWEb,
          westbound: ROUTE_VIDEOS.crosstownNWWb,
        },
      },
      {
        name: "Richmond St/Surrey St connection to Burnaby",
        videos: { northbound: ROUTE_VIDEOS.crosstownNWExtNb },
      },
      {
        name: "Sixth St connection to New Westminster Secondary",
        videos: { northbound: ROUTE_VIDEOS.sixthNwNb },
      },
    ],
    notes:
      "Lots of hills. There are 2 options in the middle; one is quieter and steeper, one is flatter and has more traffic. The bridge crossing McBride is annoying, but the adjacent community center was just rebuilt.",
  },
  cypress: {
    name: "Cypress",
    regions: [REGIONS.vancouver],
    osmRelations: [164319],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.cypressNb,
          southbound: ROUTE_VIDEOS.cypressSb,
        },
      },
    ],
    notes:
      "Constant hills. Lots of traffic calming in the north, but the whole thing is quiet. The south tip in Marpole is hard to follow (better to just take the Arbutus Greenway there). Several major streets are annoying to cross without a light: 57th, 49th, 33rd, King Edward.",
  },
  deerLakeParkway: {
    name: "Deer Lake Parkway Urban Trail",
    shortName: "Deer Lake Pkwy T.",
    regions: [REGIONS.burnaby],
    osmRelations: [2585118],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.deerLakePkwyEb,
          westbound: ROUTE_VIDEOS.deerLakePkwyWb,
        },
      },
    ],
    notes: "Besides the hill at the west end, it's very flat.",
  },
  drake: {
    name: "Drake",
    regions: [REGIONS.vancouver],
    osmRelations: [1675376],
    legs: [
      // {
      //   videos: {},
      // },
      {
        name: "Initial 2025 state",
        videos: { eastbound: ROUTE_VIDEOS.drakeEb },
      },
    ],
    notes:
      "A bit of a hill. Initially only from Burrard St to Rolston St in 2025, it was extended to Pacific Blvd in 2026.",
  },
  drummond: {
    name: "Drummond's Walk",
    regions: [REGIONS.burnaby],
    osmRelations: [2660542],
    legs: [
      {
        name: "Section above train tracks",
        videos: {
          eastbound: ROUTE_VIDEOS.drummondEb,
          westbound: ROUTE_VIDEOS.drummondWb,
        },
      },
    ],
    isIncomplete: true,
    notes:
      "A path with relatively loose gravel. It continues further east below the train tracks, but that part is not connected to the bike-able portion.",
  },
  dumfries: {
    name: "Dumfries",
    regions: [REGIONS.vancouver],
    osmRelations: [2573600],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.dumfriesNb,
          southbound: ROUTE_VIDEOS.dumfriesSb,
        },
      },
    ],
    notes:
      "Lots of hills but quiet. To the south, Borden St is also a bike route, but for some reason is not labelled as 'Dumfries.'",
  },
  dunbar: {
    name: "Dunbar St",
    regions: [REGIONS.vancouver],
    osmRelations: [5813413],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.dunbarNb,
          southbound: ROUTE_VIDEOS.dunbarSb,
        },
      },
    ],
    notes:
      "Steep and lots of cars. The painted lanes beside parked cars. Doesn't connect to anything at the north end. The uphill at the south end is very uncomfortable.",
  },
  dunsmuir: {
    name: "Dunsmuir",
    regions: [REGIONS.vancouver],
    osmRelations: [1620209],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.dunsmuirEb,
          westbound: ROUTE_VIDEOS.dunsmuirWb,
        },
      },
    ],
    notes:
      "Not very flat. The city is planning to extend this protected route along Melville, Jervis, Hastings, and Broughton to connect to Seaside.",
  },
  dunsmuirMelvillePender: {
    name: "Dunsmuir St/Melville St/Pender St",
    shortName: "Dunsmuir/Melville",
    regions: [REGIONS.vancouver],
    osmRelations: [17532967, 1657375],
    isOneWay: true,
    legs: [{ videos: { westbound: ROUTE_VIDEOS.lionsGateBridgeNb } }],
    notes:
      "Uncomfortable, one-way downhill route. The painted lane is mostly beside parked cars. The city is planning on replacing this with an extension of the separated lane on Dunsmuir, via Melville, Jervis, Hastings, and Broughton - which will no longer connect to Georgia.",
  },
  eastMall: {
    name: "East Mall",
    regions: [REGIONS.ubc],
    osmRelations: [14919079],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.eastMallNb,
          southbound: ROUTE_VIDEOS.eastMallSb,
        },
      },
    ],
    notes:
      "The south bit is not great, but the rest is quiet and flat. The painted lanes are beside parked cars.",
  },
  eastsideCrosscut: {
    name: "Eastside Crosscut",
    regions: [REGIONS.vancouver],
    osmRelations: [16409051],
    legs: [
      {
        name: "Phase 1 - North of CVG",
        videos: { northbound: ROUTE_VIDEOS.eastsideCrosscutNb },
      },
    ],
    notes:
      "Phase 1, between Central Valley Greenway and Hastings Park, was implemented in early 2026. Eventually it will extend south to the Fraser River, but the exact route has not been finalized.",
  },
  edmonds: {
    name: "Edmonds",
    regions: [REGIONS.burnaby],
    osmRelations: [],
    legs: [
      {
        name: "Sample's Path",
        videos: { southbound: ROUTE_VIDEOS.edmondsSamplesSb },
      },
      {
        name: "Byrne Creek Secondary/18th St/Salisbury Ave",
        videos: { eastbound: ROUTE_VIDEOS.edmonds18thNb },
      },
      {
        name: "15th St/Britton St/Kingsway Ave",
        videos: { northbound: ROUTE_VIDEOS.highlandParkLineWb },
      },
      {
        name: "18th Ave/19th Ave",
        videos: { northbound: ROUTE_VIDEOS.edmonds18thEb },
      },
      { name: "Stride Ave/16th Ave", videos: {} },
    ],
    notes:
      "This bike network is constantly being updated in phases, so what's shown here may be out-of-date. Mostly pretty good and flat, but lacking signage so it can be easy to get lost.",
  },
  ewen: {
    name: "Ewen Ave Greenway",
    regions: [REGIONS.newWestminster],
    osmRelations: [18549842],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.ewenEb,
          westbound: ROUTE_VIDEOS.ewenWb,
        },
      },
    ],
    notes:
      "Very flat shared use path. Often there are large poles awkwardly in the middle of the path.",
  },
  ferguson: {
    name: "Ferguson Rd",
    regions: [REGIONS.richmond],
    osmRelations: [18591682],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.fergusonEb,
          westbound: ROUTE_VIDEOS.fergusonWb,
        },
      },
    ],
    notes:
      "Very flat. The portion beside the shared use path is a new realignment of the road in late 2024. There is a lot of traffic up to the buildings around McDonald Rd, then it gets a lot quieter.",
  },
  fergusonPath: {
    name: "Ferguson Rd Path",
    regions: [REGIONS.richmond],
    osmRelations: [18591682],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.fergusonPathEb,
          westbound: ROUTE_VIDEOS.fergusonPathWb,
        },
      },
    ],
    notes:
      "A very flat shared use path from late 2024, which was then extended in late 2025. Unfortunately, you need to use roads to get to it, and the last little bit to Iona Beach is still a shared lane.",
  },
  forbesEsplanade: {
    name: "Forbes/Esplanade",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643968],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.forbesEsplanadeEb,
          westbound: ROUTE_VIDEOS.forbesEsplanadeWb,
        },
      },
    ],
    notes:
      "Forbes is a hill, the rest is flat. Upgraded from painted to (mostly) separated in around 2023. The light timings can be awkward going west.",
  },
  francesUnion: {
    name: "Frances Union",
    regions: [REGIONS.burnaby],
    osmRelations: [2585093],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.francesUnionEb,
          westbound: ROUTE_VIDEOS.francesUnionWb,
        },
      },
      {
        name: "Burnaby North Secondary School MUP",
        videos: {
          clockwise: ROUTE_VIDEOS.burnabyNorthSecondaryCw,
        },
      },
    ],
    notes:
      "Several steep hills, especially at each end. Quiet, but some major road crossings are not great. The path through Kensington Park is not super clear.",
  },
  fraserForeshoreTrail: {
    name: "Fraser Foreshore Urban Trail",
    shortName: "Fraser Foreshore T.",
    regions: [REGIONS.burnaby],
    osmRelations: [12432254],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.fraserForeshoreEb,
          westbound: ROUTE_VIDEOS.fraserForeshoreWb,
        },
      },
    ],
    notes:
      "A wide, flat, shared use path. Easy to accidentally continue on Glenlyon Pkwy Urban Trail instead of taking the correct turn. The trail continues to the east, but bikes are not allowed.",
  },
  fraserRiverTrail: {
    name: "Fraser River Trail",
    regions: [REGIONS.vancouver],
    osmRelations: [11062414],
    legs: [
      {
        name: "Southlands",
        videos: {
          eastbound: ROUTE_VIDEOS.fraserRiverSouthlandsEb,
          westbound: ROUTE_VIDEOS.fraserRiverSouthlandsWb,
        },
      },
      { name: "Fraser River Park", videos: {} },
      { name: "Marpole", videos: {} },
      {
        name: "Fraserview",
        videos: {
          eastbound: ROUTE_VIDEOS.fraserRiverFraserviewEb,
          westbound: ROUTE_VIDEOS.fraserRiverFraserviewWb,
        },
      },
      {
        name: "River District",
        videos: {
          eastbound: ROUTE_VIDEOS.fraserRiverRiverDistrictEb,
          westbound: ROUTE_VIDEOS.fraserRiverRiverDistrictWb,
        },
      },
    ],
    notes:
      "The city plans, in the very long term, to form a continuous trail. For now, it's very disjoint and the individual sections are often not very useful or convenient.",
  },
  fraserwoodTrail: {
    name: "Fraserwood Trail",
    regions: [REGIONS.richmond],
    osmRelations: [18549663],
    legs: [{ videos: {} }],
    notes: "Quite narrow at times but very flat. The east portion is gravel.",
  },
  freewayAvalon: {
    name: "Freeway Trail/Avalon Trail",
    shortName: "Freeway/Avalon Trail",
    regions: [REGIONS.burnaby],
    osmRelations: [],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.freewayAvalonEb,
        },
      },
    ],
    notes:
      "Unpleasantly close to Highway 1. Only the west end of the trail is paved, most of it is (relatively smooth) gravel. Quite flat, besides the brief road at the east end (which is also paved).",
  },
  gaglardi: {
    name: "Gaglardi Way",
    regions: [REGIONS.burnaby],
    osmRelations: [3070991],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.gaglardiNb,
          southbound: ROUTE_VIDEOS.gaglardiSb,
        },
      },
    ],
    notes:
      "A long steep hill up to SFU. Besides heavy car traffic which is all going above the speed limit. The shoulder briefly gets extremely narrow when crossing over Government St.",
  },
  gardenCity: {
    name: "Garden City Rd",
    regions: [REGIONS.richmond],
    osmRelations: [2781662],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.gardenCityNb,
          southbound: ROUTE_VIDEOS.gardenCitySb,
        },
      },
      {
        name: "Connection to Granville Ave",
        videos: { westbound: ROUTE_VIDEOS.citation },
      },
    ],
    notes:
      "Very flat, lots of cars. The painted lanes are beside the curb. The south portion is very bad. The north portion has had flimsy bollards added since filming.",
  },
  gatensbury: {
    name: "Gatensbury St/Rd",
    regions: [REGIONS.portMoody, REGIONS.coquitlam],
    osmRelations: [1758460],
    legs: [{ videos: { southbound: ROUTE_VIDEOS.gatensburySb } }],
    notes: "The north winding part is a very very steep hill.",
  },
  georgia: {
    name: "Georgia St",
    regions: [REGIONS.vancouver],
    osmRelations: [4793637],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.lionsGateBridgeSb,
          westbound: ROUTE_VIDEOS.lionsGateBridgeNb,
        },
      },
    ],
    notes:
      "Very flat. The painted lanes are beside the curb, but close to turning and fast moving cars.",
  },
  gilbert: {
    name: "Gilbert Rd",
    regions: [REGIONS.richmond],
    osmRelations: [2781706],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.gilbertNb,
          southbound: ROUTE_VIDEOS.gilbertSb,
        },
      },
      {
        name: "Adjacent MUP",
        videos: {
          northbound: ROUTE_VIDEOS.gilbertMupNb,
        },
      },
    ],
    notes:
      "Terrible bike route, fast cars will not leave sufficient space when passing - especially on the bridge. The painted lanes are beside the curb. In 2026 a MUP was added for a portion of this route, so you can now avoid most of the parts which are shared with cars (except the bridge) but will still need to use the painted lanes.",
  },
  gladstone: {
    name: "Gladstone",
    regions: [REGIONS.vancouver],
    osmRelations: [161626],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.gladstoneNb,
          southbound: ROUTE_VIDEOS.gladstoneSb,
        },
      },
    ],
    notes:
      "A relatively steep hill north of 30th. Lots of cars during school drop-off/pick-up at the north end.",
  },
  glenlyon: {
    name: "Glenlyon Urban Trail",
    regions: [REGIONS.burnaby],
    osmRelations: [2585209],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.glenlyonNb,
          southbound: ROUTE_VIDEOS.glenlyonSb,
        },
      },
    ],
    notes:
      "Surface has lots of tree roots in places. Flat, except the north tip which is steep. Connecting to Sea to River at the north end is unclear - either use a dirt desire path, or the busy roads.",
  },
  goldenEars: {
    name: "Golden Ears Bridge",
    regions: [REGIONS.langley, REGIONS.mapleRidge],
    osmRelations: [],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.goldenEarsBridgeNb,
          southbound: ROUTE_VIDEOS.goldenEarsBridgeSb,
        },
      },
    ],
    notes:
      "Going south, it's easy to miss the transition from shoulder to sidewalk. The roundabouts at the north end aren't very comfortable to use.",
  },
  grandBlvd: {
    name: "Grand Blvd",
    regions: [REGIONS.northVancouver],
    osmRelations: [6408400],
    legs: [
      {
        name: "Former one-way paths in the interior of the park",
        videos: {
          southbound: ROUTE_VIDEOS.grandBlvdSb,
        },
      },
      {
        name: "Former interim version of Grand Blvd W",
        videos: {
          northbound: ROUTE_VIDEOS.grandBlvdNb,
        },
      },
    ],
    notes:
      "Originally a clockwise loop around the inside edge of the park, but in 2026 part of Grand Blvd W was reallocated for a dedicated bi-directional bike lane. Now the old paths along the perimeter of the park are mostly pedestrian-only",
  },
  grantMcconachie: {
    name: "Grant McConachie Way",
    shortName: "Grant McConachie",
    regions: [REGIONS.richmond],
    osmRelations: [18549657],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.grantMcConachieEb,
          westbound: ROUTE_VIDEOS.grantMcConachieWb,
        },
      },
    ],
    notes:
      "A very flat shoulder next to heavy traffic. Connect from Arthur Laing bridge via the path. Transition to N Service Rd to reach the actual terminal; this route ends before it gets there.",
  },
  granville: {
    name: "Granville Ave",
    regions: [REGIONS.richmond],
    osmRelations: [2781668],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.granvilleEb,
          westbound: ROUTE_VIDEOS.granvilleWb,
        },
      },
      {
        name: "Connection from Garden City Rd",
        videos: { westbound: ROUTE_VIDEOS.citation },
      },
    ],
    notes:
      "Very flat, lots of cars. The painted lanes are beside the curb, but also often become a right-turn lane for cars. Sometimes there are flimsy posts separating the lane.",
  },
  granvilleConnector: {
    name: "Granville Connector",
    regions: [REGIONS.vancouver],
    osmRelations: [19462762],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.granvilleConnectorNb,
          southbound: ROUTE_VIDEOS.granvilleConnectorSb,
        },
      },
      {
        name: "Connecting with Arbutus Greenway through Burrard Slopes Park",
        videos: {
          northbound: ROUTE_VIDEOS.granvilleConnectorFirPathNb,
          southbound: ROUTE_VIDEOS.granvilleConnectorFirPathSb,
        },
      },
      {
        name: "Fir St connection with Arbutus Greenway",
        videos: { southbound: ROUTE_VIDEOS.granvilleConnectorFirSb },
      },
      {
        name: "Via Howe St on-ramp",
        videos: { southbound: ROUTE_VIDEOS.granvilleConnectorHoweSb },
      },
      {
        name: "Via downtown Granville St",
        videos: { southbound: ROUTE_VIDEOS.granvilleConnectorGranvilleSb },
      },
    ],
    notes:
      "New mid-2025 bike path over the Granville St Bridge. A 'quick-build' approach which will be upgraded in the future, and will eventually include a connection to 10th along the Fir St off-ramp.",
  },
  grauer: {
    name: "Grauer Rd",
    regions: [REGIONS.richmond],
    osmRelations: [18549651],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.grauerEb,
          westbound: ROUTE_VIDEOS.grauerWb,
        },
      },
    ],
    notes: "A flat and quiet road.",
  },
  greenNecklace: {
    name: "Green Necklace",
    regions: [REGIONS.northVancouver],
    osmRelations: [20294327],
    legs: [
      {
        videos: {
          clockwise: ROUTE_VIDEOS.greenNecklaceCw,
        },
      },
    ],
    notes:
      "A MUP circling through the city. The part at Grand Blvd was relocated from one-way paths in the park to a bi-directional lane on Grand Blvd W in 2026.",
  },
  guildford: {
    name: "Guildford Way",
    regions: [REGIONS.portMoody, REGIONS.coquitlam],
    osmRelations: [],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.guildfordMurrayEb,
          westbound: ROUTE_VIDEOS.guildfordMurrayWb,
        },
      },
    ],
    notes:
      "Relatively flat, with a minor hill at the municipality boundary. Port Moody's portion has an uncomfortable narrow painted lane. Coquitlam's portion has nice protected lanes.",
  },
  haro: {
    name: "Haro",
    regions: [REGIONS.vancouver],
    osmRelations: [1657398],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.haroEb,
          westbound: ROUTE_VIDEOS.haroWb,
        },
      },
    ],
    notes: "A big hill in the middle, but quiet.",
  },
  hastingsPark: {
    name: "Hastings Park",
    regions: [REGIONS.vancouver],
    osmRelations: [5363236],
    legs: [
      {
        name: "Windermere <-> Portside",
        videos: {
          northbound: ROUTE_VIDEOS.hastingsWindermerePortside,
          southbound: ROUTE_VIDEOS.hastingsPortsideWindermere,
        },
      },
      {
        name: "Pandora <-> Cassiar",
        videos: { westbound: ROUTE_VIDEOS.hastingsCassiarPandora },
      },
      { name: "Pandora <-> Portside", videos: {} },
      {
        name: "Windermere <-> Cassiar",
        videos: { northbound: ROUTE_VIDEOS.hastingsWindermereCassiar },
      },
      {
        name: "Cassiar <-> Portside",
        videos: {
          northbound: ROUTE_VIDEOS.hastingsCassiarPortside,
          southbound: ROUTE_VIDEOS.hastingsPortsideCassiar,
        },
      },
      { name: "Pandora <-> Windermere", videos: {} },
    ],
    notes:
      "Numerous paths throughout the park. Some are easy to follow, others are confusing. Some paths may be closed during the PNE and other times. It doesn't look like the bike lane was rebuilt when the amphitheatre was constructed on Miller Rd.",
  },
  heather: {
    name: "Heather",
    regions: [REGIONS.vancouver],
    osmRelations: [161627],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.heatherNb,
          southbound: ROUTE_VIDEOS.heatherSb,
        },
      },
      {
        name: "Eric Hamber connection",
        videos: {
          northbound: ROUTE_VIDEOS.heatherEricHamberNb,
          southbound: ROUTE_VIDEOS.heatherEricHamberSb,
        },
      },
      {
        name: "King Edward Station connection",
        videos: {
          eastbound: ROUTE_VIDEOS.heatherKingEdwardEb,
        },
      },
    ],
    notes:
      "Lots of hills, some steep. Potentially confusing to follow between 52nd and 37th. The portion south of 49th has no traffic calming and can get very busy at times unfortunately.",
  },
  highbury: {
    name: "Highbury St",
    regions: [REGIONS.vancouver],
    osmRelations: [17539603],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.highburyNb,
          southbound: ROUTE_VIDEOS.highburySb,
        },
      },
    ],
    notes:
      "A gentle hill. No traffic calming, but is usually relatively quiet.",
  },
  highlandParkLine: {
    name: "Highland Park Line",
    regions: [REGIONS.burnaby],
    osmRelations: [2588809],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.highlandParkLineEb,
          westbound: ROUTE_VIDEOS.highlandParkLineWb,
        },
      },
    ],
    notes:
      "Relatively flat path. The configuration at Kingsway has changed several times.",
  },
  hillcrest: {
    name: "Hillcrest",
    regions: [REGIONS.vancouver],
    osmRelations: [1618773],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.hillcrestEb,
          westbound: ROUTE_VIDEOS.hillcrestWb,
        },
      },
    ],
    notes:
      "Annoyingly indirect. Quiet but lots of hills. Involves a short alley.",
  },
  homer: {
    name: "Homer St",
    regions: [REGIONS.vancouver],
    osmRelations: [1620211],
    isOneWay: true,
    legs: [{ videos: { northbound: ROUTE_VIDEOS.homerNb } }],
    notes:
      "The painted lane is beside parked cars, and the parking width is narrow. Plenty of hills. When Richards used to be one-way southbound, this was more useful, but now Richards is a much better (two-way) alternative.",
  },
  hornby: {
    name: "Hornby",
    regions: [REGIONS.vancouver],
    osmRelations: [1620212],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.hornbyNb,
          southbound: ROUTE_VIDEOS.hornbySb,
        },
      },
    ],
    notes:
      "Not very flat, but a great connection between the Burrard Bridge and the Convention Center. The light timing is not great for southbound cyclists.",
  },
  horseshoeBay: {
    name: "Horseshoe Bay Dr",
    regions: [REGIONS.westVancouver],
    osmRelations: [1158995],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.horseshoeBayNb,
          southbound: ROUTE_VIDEOS.horseshoeBaySb,
        },
      },
    ],
    notes:
      "Lots of hills. The shoulder is quite narrow a couple of times, but most traffic is on the Sea-to-Sky Highway instead of here.",
  },
  howes: {
    name: "Howes St",
    regions: [REGIONS.newWestminster],
    osmRelations: [18549843],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.howesNb,
          southbound: ROUTE_VIDEOS.howesSb,
        },
      },
    ],
    notes:
      "Very flat. The south half is a nice shared use path, but the north half is terrible. Consider Wood St or Boundary Trail instead.",
  },
  imperial: {
    name: "Imperial Dr",
    isGap: true,
    regions: [REGIONS.vancouver],
    osmRelations: [],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.imperialNb,
          southbound: ROUTE_VIDEOS.imperialSb,
        },
      },
    ],
    notes: "Relatively flat. Quiet-ish, but the cars go very fast.",
  },
  imperialLandingTrail: {
    name: "Imperial Landing Trail",
    regions: [REGIONS.richmond],
    osmRelations: [2588493],
    legs: [{ videos: { westbound: ROUTE_VIDEOS.imperialLandingWb } }],
    notes: "A flat shared use path which varies a lot in width.",
  },
  imperialPowerline: {
    name: "Imperial Trail/Powerline Trail",
    shortName: "Imperial/Powerline",
    regions: [REGIONS.ubc],
    osmRelations: [14923754],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.imperialPowerlineEb,
          westbound: ROUTE_VIDEOS.imperialPowerlineWb,
        },
      },
    ],
    notes:
      "A gentle hill to the east. The shared use path gets wider as you go east, but also busier, with lots of dogs.",
  },
  inglis: {
    name: "Inglis Dr",
    regions: [REGIONS.richmond],
    osmRelations: [9],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.inglisEb,
          westbound: ROUTE_VIDEOS.inglisWb,
        },
      },
    ],
    notes:
      "Very flat, a dead-end. Shoulder gets very narrow at the west end, but there's not much traffic.",
  },
  inverness: {
    name: "Inverness",
    regions: [REGIONS.vancouver],
    osmRelations: [164343],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.invernessNb,
          southbound: ROUTE_VIDEOS.invernessSb,
        },
      },
    ],
    notes:
      "Very steep. Quiet, but cars will be impatient to pass you going uphill. The configuration at Marine is confusing, you briefly travel on the left of opposing bikes.",
  },
  jonesMahon: {
    name: "Jones/Mahon",
    regions: [REGIONS.northVancouver],
    osmRelations: [5370930, 20294310],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.jonesNb,
        },
      },
      {
        name: "Hwy 1 overpass",
        videos: {
          northbound: ROUTE_VIDEOS.jonesOverpassNb,
        },
      },
    ],
    notes:
      "Gradual but steady hill. The middle section also has a MUP (the Green Necklace) along the side, which is a good alternative.",
  },
  keefer: {
    name: "Keefer",
    regions: [REGIONS.vancouver],
    osmRelations: [1618774],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.keeferEb,
          westbound: ROUTE_VIDEOS.keeferWb,
        },
      },
    ],
    notes:
      "Some minor hills. The west half is quite bad, the east half is quiet. Use Adanac instead though.",
  },
  eKeith: {
    name: "E Keith Rd",
    regions: [REGIONS.northVancouver],
    osmRelations: [1618774],
    isIncomplete: true,
    legs: [
      {
        name: "Between St Andrews & Grand Blvd",
        videos: {
          eastbound: ROUTE_VIDEOS.eKeithEb,
          westbound: ROUTE_VIDEOS.eKeithWb,
        },
      },
    ],
    notes:
      "A painted lane between moving and parked cars. There are also bike lanes further east on E Keith Rd, around Mountain Hwy.",
  },
  wKeith13th: {
    name: "W Keith Rd/13th St",
    regions: [REGIONS.northVancouver],
    osmRelations: [1618774, 1643958],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.wKeith13thEb,
          westbound: ROUTE_VIDEOS.wKeith13thWb,
        },
      },
    ],
    notes:
      "Varies in quality, but generally the further east you are the worse it is. The painted lane is usually against the curb. The westbound shared lane is downhill. Formerly you might want to connect to Grand Blvd E, but the bike lane has been relocated to Grand Blvd W.",
  },
  kensington: {
    name: "Kensington Urban Trail",
    shortName: "Kensington Trail",
    regions: [REGIONS.burnaby],
    osmRelations: [2588961],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.kensingtonNb,
          southbound: ROUTE_VIDEOS.kensingtonSb,
        },
      },
    ],
    notes:
      "Flat in the middle with hills at either end. The north end connects to nothing, best to exit early to Central Valley Greenway. Pedestrian lights won't change for you unless you press the button - extremely poor design. The intersection at Canada Way is annoying.",
  },
  kent: {
    name: "Kent",
    regions: [REGIONS.vancouver],
    osmRelations: [161631],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.kentEb,
          westbound: ROUTE_VIDEOS.kentWb,
        },
      },
      {
        name: "Connection to Kerr St via Kinross/Marine",
        videos: {
          westbound: ROUTE_VIDEOS.marineWayKinrossWb,
        },
      },
    ],
    notes:
      "Flat. The painted lanes are beside the curb. Generally, the further east you go the better this route is. But the surface is extremely bad in multiple places. The west portion might be the worst bike route in the city. The east has had detours for years due to adjacent construction, but it looks like that might be over as of early 2026.",
  },
  kerr: {
    name: "Kerr St",
    regions: [REGIONS.vancouver],
    osmRelations: [5830700],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.kerrNb,
          southbound: ROUTE_VIDEOS.kerrSb,
        },
      },
    ],
    notes:
      "Very steep hill. The painted lanes north of Rosemont Dr are beside parked cars; south, they are beside the curb, sometimes with parked cars on your left. When the road curves at the north end, considering turning onto/from Kerr instead of using Rupert.",
  },
  killarney: {
    name: "Killarney",
    regions: [REGIONS.vancouver],
    osmRelations: [5704965],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.killarneyEb,
          westbound: ROUTE_VIDEOS.killarneyWb,
        },
      },
    ],
    notes:
      "A brief alternative to Ridgeway which is one block over. Unfortunately it's a lot hillier than Ridgeway, but quieter and has a light instead of a 4-way stop at Elliott.",
  },
  kingEdward: {
    name: "King Edward Ave",
    regions: [REGIONS.vancouver],
    osmRelations: [17174582],
    legs: [
      {
        name: "Between Dunbar & Cypress",
        videos: {
          eastbound: ROUTE_VIDEOS.kingEdwardEb,
          westbound: ROUTE_VIDEOS.kingEdwardWb,
        },
      },
      {
        name: "At King Edward Station",
        videos: {
          eastbound: ROUTE_VIDEOS.kingEdwardCambieEb,
        },
      },
    ],
    notes:
      "Flat in the middle with significant climbs out in either direction. The painted lanes are usually beside parked cars. The intersection at Arbutus was improved in late 2024. In 2025 the route was extending west from Quesnel Dr to Dunbar St.",
  },
  kingEdwardSt: {
    name: "King Edward St",
    regions: [REGIONS.coquitlam],
    osmRelations: [3250949],
    legs: [
      {
        name: "MUP",
        videos: { southbound: ROUTE_VIDEOS.kingEdwardStMupSb },
      },
      {
        name: "Roadway",
        videos: { northbound: ROUTE_VIDEOS.kingEdwardStNb },
      },
    ],
    notes:
      "An overpass of Hwy 1 and the railway, with painted lanes on both sides and a MUP on the west side.",
  },
  kingswayPortCoquitlam: {
    name: "Kingsway Ave",
    regions: [REGIONS.portCoquitlam],
    osmRelations: [],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.kingswayPortCoquitlamEb,
          westbound: ROUTE_VIDEOS.kingswayPortCoquitlamWb,
        },
      },
    ],
    notes:
      "A new MUP from late 2024. Very flat, a few zig-zags, and one terrible intersection at Mary Hill Bypass.",
  },
  knightStreetBridge: {
    name: "Knight Street Bridge",
    regions: [REGIONS.vancouver, REGIONS.richmond],
    osmRelations: [5830723],
    legs: [
      {
        name: "between Inverness and Bridgeport Rd",
        videos: {
          northbound: ROUTE_VIDEOS.knightStBridgeNb,
          southbound: ROUTE_VIDEOS.knightStBridgeSb,
        },
      },
      {
        name: "exiting to Borden St via 64th Ave",
        videos: { northbound: ROUTE_VIDEOS.knightStBridgeVia64th },
      },
    ],
    notes:
      "One of the worst bridges, extremely narrow sidewalk, very annoying to pass a pedestrian. The slip lanes mid-way across are very bad to cross too. The south end doesn't connect to anything. The north end has several connections but some are unclear. The shared lane on Marine is mostly a bus lane and you only use it when traffic is stopped at a red light so it's ok.",
  },
  lakeCity: {
    name: "Lake City Way",
    regions: [REGIONS.burnaby],
    osmRelations: [],
    legs: [{ videos: { northbound: ROUTE_VIDEOS.lakeCityNb } }],
    notes: "Half flat low-traffic MUP, half wide hilly industrial road.",
  },
  lakes: {
    name: "Lakes",
    regions: [REGIONS.burnaby],
    osmRelations: [1568694],
    legs: [{ videos: { northbound: ROUTE_VIDEOS.lakesNb } }],
    notes:
      "Multiple steep hills. The portion along Sperling varies a lot but is overall quite bad. You can skip part of Sperling by using the path along Kensington. A new pedestrian/cyclist overpass of the Trans-Canada Highway is being built just to the east of this.",
  },
  lakewood: {
    name: "Lakewood",
    regions: [REGIONS.vancouver],
    osmRelations: [161181],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.lakewoodNb,
          southbound: ROUTE_VIDEOS.lakewoodSb,
        },
      },
    ],
    notes:
      "Much hillier than the nearby car routes (such as Victoria and Nanaimo) unfortunately. But relatively quiet.",
  },
  lansdowneHollybridge: {
    name: "Lansdowne Rd/Hollybridge Way Path",
    shortName: "Lansdowne Rd Path",
    regions: [REGIONS.richmond],
    osmRelations: [18540974],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.lansdowneHollybridgeEb,
        },
      },
    ],
    notes:
      "A flat MUP which doesn't connect to any other comfortable routes besides Middle Arm Trail.",
  },
  larson: {
    name: "Larson",
    regions: [REGIONS.northVancouver],
    osmRelations: [2236819],
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.larsonEb } }],
    notes: "A busy road on a hill with inconsistent infrastructure.",
  },
  lionsGate: {
    name: "Lions Gate Bridge & Stanley Park Causeway",
    shortName: "Lions Gate Bridge",
    regions: [REGIONS.vancouver, REGIONS.westVancouver],
    osmRelations: [3928567],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.lionsGateBridgeNb,
          southbound: ROUTE_VIDEOS.lionsGateBridgeSb,
        },
      },
    ],
    notes:
      "A long gradual climb then descent in both directions. Pedestrians can only use the east side of the causeway, but both sides of the bridge.",
  },
  lionsGateVillage: {
    name: "Lions Gate Village",
    regions: [REGIONS.northVancouver],
    osmRelations: [],
    legs: [{ videos: { southbound: ROUTE_VIDEOS.lionsGateVillageSb } }],
    notes:
      "A connection between the Lions Gate Bridge and Capilano Rd. There are sharrows on the ground, but no signs directing you toward any destination so you'll likely miss the shared use path in the middle.",
  },
  londonDublin: {
    name: "London/Dublin Greenway",
    shortName: "London/Dublin Gr.",
    regions: [REGIONS.newWestminster],
    osmRelations: [1209466],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.londonDublinEb,
          westbound: ROUTE_VIDEOS.londonDublinWb,
        },
      },
      {
        name: "Memorial Park extension",
        videos: {
          eastbound: ROUTE_VIDEOS.memorialParkEb,
        },
      },
    ],
    notes:
      "The west end has a steep hill. It's a 'greenway' but is basically entirely on-street, though mostly quiet. The east end has a new MUP through Memorial Park to connect to New Westminster Secondary. The city plans to add a MUP at the east end to connect down to Moody Park, although it's already legal to use the sidewalk there.",
  },
  lougheed: {
    name: "Lougheed Hwy",
    regions: [REGIONS.burnaby, REGIONS.coquitlam],
    osmRelations: [3070992],
    isIncomplete: true,
    legs: [
      {
        name: "Burnaby & Coquitlam: Vancouver <-> Mary Hill Bypass",
        videos: {
          eastbound: ROUTE_VIDEOS.lougheedEb,
          westbound: ROUTE_VIDEOS.lougheedWb,
        },
      },
      {
        name: "Coquitlam: Cape Horn Interchange <-> Coquitlam Town Centre",
        videos: {
          eastbound: ROUTE_VIDEOS.lougheedCoquitlamEb,
          westbound: ROUTE_VIDEOS.lougheedCoquitlamWb,
        },
      },
    ],
    notes:
      "A very uncomfortable route for the most part, though some sections are separated and nice. The portion which is intertwined with the Trans-Canada Highway is extremely uncomfortable, especially westbound. I would not recommend continuing east of Colony Farm Rd, the shoulder gets very narrow. At the west end, it's best to connect to Central Valley Greenway via the path along Gilmore. The painted lanes are beside the curb, not beside parked cars.",
  },
  lowLevel: {
    name: "Low Level Rd",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643968],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.lowLevelEb,
          westbound: ROUTE_VIDEOS.lowLevelWb,
        },
      },
    ],
    notes:
      "A reasonably wide shoulder on a fast road with very few intersections.",
  },
  lynas: {
    name: "Lynas Ln",
    regions: [REGIONS.richmond],
    osmRelations: [15323035],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.lynasNb,
          southbound: ROUTE_VIDEOS.lynasSb,
        },
      },
    ],
    notes:
      "Very flat. The part north of Westminster Hwy gets a lot of cars at times - but you can avoid that as of late 2025, because there's a new protected lane along Westminster Hwy to connect to No. 2 Road and the bridge.",
  },
  lynnValley: {
    name: "Lynn Valley Rd",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643969],
    isIncomplete: true,
    legs: [{ videos: {} }],
    notes:
      "Extends up to around Peters Rd. Inconsistent infrastructure, often very uncomfortable and bad.",
  },
  mackay: {
    name: "MacKay",
    regions: [REGIONS.northVancouver],
    osmRelations: [3930005],
    legs: [
      { videos: { northbound: ROUTE_VIDEOS.mackayNb } },
      {
        name: "MacKay Rd MUP",
        videos: { southbound: ROUTE_VIDEOS.mackayMupSb },
      },
    ],
    notes:
      "This seems to be two disconnected routes with the same name, separated by Marine Dr. Southbound, it's not possible to turn left onto Marine Dr, there's no proper way to continue south. The north part is steep and quiet-ish, and doesn't connect to anything. The south part is flat and busy-ish, and also has a MUP along the west side with some poles in it.",
  },
  mainCotton: {
    name: "Main St/Cotton Rd",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643970],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.mainCottonEb,
          westbound: ROUTE_VIDEOS.mainCottonWb,
        },
      },
    ],
    notes:
      "Flat. The painted lanes are beside the curb. Car traffic gets really backed up and you can pass it all. The 'detour' at the east end, away from Main St, is a little annoying - especially westbound, when it takes up to 3 minutes to turn left back onto Main St. But the separated lane there is new from 2024.",
  },
  marineNw: {
    name: "NW Marine",
    shortName: "NW Marine (UBC)",
    regions: [REGIONS.vancouver, REGIONS.ubc],
    osmRelations: [14889335],
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.nwMarineEb } }],
    notes:
      "A long steep hill up to UBC and a milder hill at the east end, but flat besides that. Quite uncomfortable. Much of the painted lanes are beside parked cars, sometimes perpendicular parking.",
  },
  marineSw: {
    name: "SW Marine",
    shortName: "SW Marine (UBC)",
    regions: [REGIONS.vancouver, REGIONS.ubc],
    osmRelations: [19843516, 164352],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.swMarineEb,
          westbound: ROUTE_VIDEOS.swMarineWb,
        },
      },
    ],
    notes:
      "A long gradual hill with lots of traffic. The portions with a shoulder are quite wide, but crossing the slip lanes at 16th is quite horrible. The painted lanes are beside the curb.",
  },
  marineNv: {
    name: "Marine Dr/3rd St (North Vancouver)",
    shortName: "Marine/3rd (NV)",
    regions: [REGIONS.northVancouver],
    osmRelations: [],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.marineNvEb,
          westbound: ROUTE_VIDEOS.marineNvWb,
        },
      },
    ],
    notes:
      "Flat. One of the worst routes in the area. Some of the shared lane portions are bus lanes, which is not so bad, but most aren't, and even those that are frequently allow right-turning vehicles. The painted lanes are mostly beside the curb.",
  },
  marineWv: {
    name: "Marine Dr (West Vancouver)",
    shortName: "Marine Dr (WV)",
    regions: [REGIONS.westVancouver],
    osmRelations: [11737899],
    legs: [
      { videos: { westbound: ROUTE_VIDEOS.marineDrWb } },
      {
        name: "St Georges Ave: Alternate Route",
        videos: {
          eastbound: ROUTE_VIDEOS.stGeorgesEb,
          westbound: ROUTE_VIDEOS.stGeorgesWb,
        },
      },
      {
        name: "Greenleaf Rd: Alternate Route",
        videos: {
          eastbound: ROUTE_VIDEOS.greenleafEb,
          westbound: ROUTE_VIDEOS.greenleafWb,
        },
      },
      {
        name: "Water Ln/Piccadilly S: Alternate Route",
        videos: {
          eastbound: ROUTE_VIDEOS.waterPiccadillyEb,
          westbound: ROUTE_VIDEOS.waterPiccadillyWb,
        },
      },
    ],
    notes:
      "Lots of hills, but still the most flat way to get to Horseshoe Bay. The painted lanes are beside the curb. Most drivers are reasonable, but with the winding road it's very unpleasant to be passed. Some sections have a brief alternate route, usually to allow you to do a steep climb without worrying about traffic behind you, but often involve extra hills.",
  },
  marineWay: {
    name: "Marine Way",
    regions: [REGIONS.burnaby, REGIONS.vancouver],
    osmRelations: [164352],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.marineWayEb,
          westbound: ROUTE_VIDEOS.marineWayWb,
        },
      },
      {
        name: "Between Kerr St and Kinross St",
        videos: {
          westbound: ROUTE_VIDEOS.marineWayKinrossWb,
        },
      },
    ],
    notes:
      "Flat, besides the very east end. The shoulder is often full of rocks and other debris. The intersection with Boundary is very hostile towards cyclists and pedestrians, you will need to dismount",
  },
  marryHillBypass: {
    name: "Mary Hill Bypass",
    isIncomplete: true,
    regions: [REGIONS.coquitlam, REGIONS.portCoquitlam],
    osmRelations: [3250950],
    legs: [
      {
        name: "Coquitlam River",
        videos: {
          eastbound: ROUTE_VIDEOS.lougheedEb,
          westbound: ROUTE_VIDEOS.lougheedWb,
        },
      },
    ],
    notes:
      "Extremely unpleasant. Minor hills. It appears that you can continue east via the shoulder (which I haven't mapped), but it's much nicer to use PoCo Trail.",
  },
  masumiMitsui: {
    name: "Masumi Mitsui Greenway",
    shortName: "Masumi Mitsui Gr.",
    regions: [REGIONS.vancouver],
    osmRelations: [1618723],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.masumiMitsuiEb,
          westbound: ROUTE_VIDEOS.masumiMitsuiWb,
        },
      },
    ],
    notes:
      "Not very flat. Hardly a greenway - it's mostly on-street with little traffic calming. The east end is different depending on which direction you're traveling, which can be confusing - it seems unnecessary too, Lynbrook would be fine both directions. The route shifts to 58th briefly at Langara, which is annoying - 59th is wide enough for a separated lane. Unfortunately many drivers use this route to access Knight St.",
  },
  mcdonaldBeachTrail: {
    name: "McDonald Beach Trail",
    shortName: "McDonald Beach T.",
    regions: [REGIONS.richmond],
    osmRelations: [18549652],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.mcdonaldBeachTrailEb,
          westbound: ROUTE_VIDEOS.mcdonaldBeachTrailWb,
        },
      },
    ],
    notes:
      "Very flat, but the surface has lots of holes/indentations, which may be full of water.",
  },
  metrotown: {
    name: "Metrotown",
    regions: [REGIONS.burnaby],
    osmRelations: [2588922],
    legs: [
      {
        videos: {
          clockwise: ROUTE_VIDEOS.metrotownCw,
          counterclockwise: ROUTE_VIDEOS.metrotownCcw,
        },
      },
    ],
    notes:
      "Relatively flat, but extremely busy. It doesn't actually go to Metrotown, just circles around it. It's unclear what purpose this route serves. A straight(ish) route from the skytrain station to Sussex, connecting to the mall, would be much more useful.",
  },
  middleArm: {
    name: "Middle Arm Trail",
    regions: [REGIONS.richmond],
    osmRelations: [2588496],
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.middleArmEb } }],
    notes:
      "Very flat, but the surface varies a lot in quality and is often gravel. Confusingly, it's a dead-end shortly after Cambie Rd.",
  },
  midtown: {
    name: "Midtown",
    regions: [REGIONS.vancouver, REGIONS.burnaby],
    osmRelations: [17464217, 17464217],
    legs: [
      {
        name: "Vancouver",
        videos: {
          eastbound: ROUTE_VIDEOS.midtownVancouverEb,
          westbound: ROUTE_VIDEOS.midtownVancouverWb,
        },
      },
      {
        name: "Burnaby",
        videos: {
          eastbound: ROUTE_VIDEOS.midtownBurnabyEb,
          westbound: ROUTE_VIDEOS.midtownBurnabyWb,
        },
      },
      {
        name: "Alternate route at Deer Lake",
        videos: {
          eastbound: ROUTE_VIDEOS.midtownBurnabyEbAltDeerLake,
        },
      },
    ],
    notes:
      "There are a lot of hills. The east bit of Vancouver, on 29th, is particularly bad - hills combined with fast traffic. The signage in Burnaby is lacking, so it's not entirely clear where the route ends, and its easy to miss multiple turns near the Trans-Canada Highway.",
  },
  millenniumTrail: {
    name: "Millennium Trail",
    regions: [REGIONS.newWestminster],
    osmRelations: [18549858],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.millenniumNb,
          southbound: ROUTE_VIDEOS.millenniumSb,
        },
      },
    ],
    notes: "Lots of hills.",
  },
  miller: {
    name: "Miller Rd",
    regions: [REGIONS.richmond],
    osmRelations: [18549655],
    legs: [{ videos: { westbound: ROUTE_VIDEOS.millerWb } }],
    notes:
      "Very flat. The east portion is quite uncomfortable, especially eastbound.",
  },
  minoru: {
    name: "Minoru Blvd",
    regions: [REGIONS.richmond],
    osmRelations: [2781707],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.minoruNb,
          southbound: ROUTE_VIDEOS.minoruSb,
        },
      },
    ],
    notes: "Very flat, lots of traffic. The painted lanes are beside the curb.",
  },
  mosaic: {
    name: "Mosaic",
    regions: [REGIONS.vancouver],
    osmRelations: [161164],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.mosaicNb,
          southbound: ROUTE_VIDEOS.mosaicSb,
        },
      },
    ],
    notes:
      "Lots of hills, but mostly quiet. The south (east) end leads to an alley which eventually connects to BC Parkway. The Grandview Cut crossing was closed to cars around 2022, and in 2026 was made a community space.",
  },
  mosquitoCreek: {
    name: "Mosquito Creek",
    regions: [REGIONS.northVancouver],
    osmRelations: [],
    // isOneWay: true,
    isIncomplete: true,
    legs: [
      {
        videos: { northbound: ROUTE_VIDEOS.mosquitoCreekNb },
      },
    ],
    notes:
      "Mostly gravel, mostly not very steep. There's a gap at Larson where you need to briefly use the sidewalk, and north of there it is one-way (uphill). May continue north of Queens Rd (restarting around Evergreen Pl).",
  },
  murray: {
    name: "Murray St",
    regions: [REGIONS.portMoody],
    osmRelations: [],
    legs: [
      { name: "MUP", videos: { westbound: ROUTE_VIDEOS.guildfordMurrayWb } },
      {
        name: "Eastbound lane",
        videos: { eastbound: ROUTE_VIDEOS.guildfordMurrayEb },
      },
    ],
    notes:
      "A flat MUP on the north side which often requires navigating around pedestrians, plus an eastbound lane on the south side.",
  },
  nanaimo: {
    name: "Nanaimo St",
    regions: [REGIONS.vancouver],
    osmRelations: [16639283],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.nanaimoNb,
          southbound: ROUTE_VIDEOS.nanaimoSb,
        },
      },
    ],
    notes:
      "Gentle hills. Between fast traffic and parked cars, but there is a sufficient buffer. Doesn't really connect to anything in the south half.",
  },
  nelson: {
    name: "Nelson St",
    regions: [REGIONS.vancouver],
    osmRelations: [15968021],
    isOneWay: true,
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.cambieBridgeNelsonSb } }],
    notes:
      "One-way downhill connection to the Cambie St Bridge. The light timing works very well. Watch for turning cars though.",
  },
  nelsonAve: {
    name: "Nelson Ave Path",
    regions: [REGIONS.burnaby],
    osmRelations: [],
    legs: [{ videos: { southbound: ROUTE_VIDEOS.nelsonPathSb } }],
    notes:
      "Flat. Good access to Bonsor, but doesn't connect to any reasonable routes at the north end.",
  },
  nicola: {
    name: "Nicola",
    regions: [REGIONS.vancouver],
    osmRelations: [4793638],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.nicolaNb,
          southbound: ROUTE_VIDEOS.nicolaSb,
        },
      },
    ],
    notes:
      "A hill. In theory quiet, but there can be traffic. Mostly useful for coming off of Georgia from the Lions Gate Bridge and transitioning to Haro, though you could do that on Cardero.",
  },
  no2: {
    name: "No. 2 Rd",
    regions: [REGIONS.richmond],
    osmRelations: [2781708],
    legs: [
      {
        name: "From/to Lynas Ln, via Westminster Hwy",
        videos: {
          northbound: ROUTE_VIDEOS.no2Nb25,
          southbound: ROUTE_VIDEOS.no2Sb,
        },
      },
      {
        name: "From/to Lynas Ln, via River Rd",
        videos: { northbound: ROUTE_VIDEOS.no2Nb },
      },
      {
        name: "To Lynas Ln, via Dover Cr",
        videos: {},
      },
    ],
    notes:
      "Painted lane over the bridge, beside the curb. Relatively flat, for a bridge. You can use the sidewalk as a shared use path instead. As of late 2025, you can now connect with Lynas Ln via a protected path along Westminster Hwy, or via Dover Cr.",
  },
  no2Bridge: {
    name: "No. 2 Rd Bridge",
    regions: [REGIONS.richmond],
    osmRelations: [],
    legs: [
      {
        name: "To/from Middle Arm Trail",
        videos: {
          northbound: ROUTE_VIDEOS.no2BridgeNb,
          southbound: ROUTE_VIDEOS.no2BridgeSb,
        },
      },
      {
        name: "To Lynas Ln via Dover Cr",
        videos: {},
      },
    ],
    notes:
      "The shared use sidewalk of the bridge - the only comfortable way to cross to Sea Island. There are no signs saying you have to use the right side, so I'd recommend the west side for both directions, accessed via the MUP connections to Dover Cr or Middle Arm Trail.",
  },
  no2Path: {
    name: "No. 2 Rd Path",
    regions: [REGIONS.richmond],
    osmRelations: [18540935],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.no2PathNb,
          southbound: ROUTE_VIDEOS.no2PathSb,
        },
      },
    ],
    notes: "Very flat shared use path.",
  },
  no3: {
    name: "No. 3 Rd",
    regions: [REGIONS.richmond],
    osmRelations: [18545585],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.no3Nb,
          southbound: ROUTE_VIDEOS.no3Sb,
        },
      },
    ],
    notes:
      "Very flat. The painted lanes are beside the curb, and sometimes slightly elevated from the road. Northbound is quite bad, and southbound is absolutely terrible. Access from Granville Ave is recommended via Buswell St and Cook Rd, but these are also not good roads for cycling.",
  },
  no6Path: {
    name: "No. 6 Rd Path",
    regions: [REGIONS.richmond],
    osmRelations: [19202709],
    legs: [{ videos: { southbound: ROUTE_VIDEOS.no6PathSb } }],
    notes:
      "A couple of brief shared use paths, which don't connect to each other, nor anything else really besides Westminster Hwy at the south end.",
  },
  northSouth: {
    name: "North/South",
    regions: [REGIONS.burnaby],
    osmRelations: [2588923],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.northSouthNb,
          southbound: ROUTE_VIDEOS.northSouthSb,
        },
      },
    ],
    notes:
      "Two very different halves. The north half is flat but busy with traffic - and doesn't connect to anything at all; consider Willingdon instead. The south half is a steep hill but relatively calm.",
  },
  nService: {
    name: "North Service Rd",
    regions: [REGIONS.richmond],
    osmRelations: [18549649],
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.nServiceEb } }],
    notes:
      "Very flat. Probably the best way to approach the YVR terminal, from the shared use sidewalk on Templeton Station Rd.",
  },
  oaklandBurris: {
    name: "Oakland St/Burris St",
    shortName: "Oakland/Burris",
    regions: [REGIONS.burnaby],
    osmRelations: [3108350],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.oaklandBurrisEb,
          westbound: ROUTE_VIDEOS.oaklandBurrisWb,
        },
      },
    ],
    notes:
      "A long steep hill with lots of traffic. The painted lanes are beside the curb. At the east end, you can continue and connect with Midtown. At the west end, going eastbound is confusing as you briefly use an adjacent street, and the shared use paths on Dover and southwards on Royal Oak don't quite connect to anything.",
  },
  oakridge: {
    name: "Oakridge Park",
    regions: [REGIONS.vancouver],
    osmRelations: [20607609, 20631252],
    legs: [{ name: "Perimeter", videos: {} }],
    notes:
      "The perimeter of the re-developed mall includes bike lanes, though some sections are still under construction. They were meant to be bi-directional, but half appear to be one-way.",
  },
  oakStreetBridge: {
    name: "Oak Street Bridge",
    regions: [REGIONS.vancouver, REGIONS.richmond],
    osmRelations: [11255695],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.oakNb,
          southbound: ROUTE_VIDEOS.oakSb,
        },
      },
    ],
    notes:
      "Bikes are not allowed on the road. It doesn't say anywhere that you need to use the right sidewalk; the west side is much more useful for both north- and southbound travel. The surface is very bumpy. The annoying barriers at the south end of the east side may have been adjusted since filming.",
  },
  odlin: {
    name: "Odlin",
    regions: [REGIONS.richmond],
    osmRelations: [17480707],
    legs: [{ videos: { westbound: ROUTE_VIDEOS.odlinWb } }],
    notes:
      "Very flat. Some parts lack any signage, and it's easy to miss some turns. The east end is very close to the end of Shell Rd Trail, but there's no connection. Odlin park doesn't have proper curb ramps for cyclists. It's not exactly clear where the route ends at the west.",
  },
  offBroadway: {
    name: "Off Broadway",
    regions: [REGIONS.vancouver],
    osmRelations: [162071],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.offBroadwayEb,
          westbound: ROUTE_VIDEOS.offBroadwayWb,
        },
      },
    ],
    notes:
      "The west portion is useful (but steep). East of Heather is annoyingly indirect, and has plenty of hills; better to use 10th. Crossing Cambie and using Yukon is uncomfortable, it's much better to use Ash, 5th, and the path along 2nd in-between (this is also shorter and less steep).",
  },
  ontario: {
    name: "Ontario",
    regions: [REGIONS.vancouver],
    osmRelations: [162090],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.ontarioNb,
          southbound: ROUTE_VIDEOS.ontarioSb,
        },
      },
      {
        name: "Oakridge Station connection",
        videos: { eastbound: ROUTE_VIDEOS.fortySecondEb },
      },
      {
        name: "King Edward Station connection",
        videos: { eastbound: ROUTE_VIDEOS.kingEdwardCambieEb },
      },
    ],
    notes:
      "Long steep uphill, some flat-ish, then long steep downhill. Much of the north and middle is traffic calmed, but cars can use it as a shortcut between 49th and Marine. Still one of the best north-south routes outside of downtown.",
  },
  pandora: {
    name: "Pandora",
    regions: [REGIONS.vancouver],
    osmRelations: [13359450],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.pandoraEb,
          westbound: ROUTE_VIDEOS.pandoraWb,
        },
      },
    ],
    notes:
      "Some hills and some traffic calming. A few major road crossings (Commercial and Victoria) have no light, which is uncomfortable. It's annoying that the west end has such a detour to get to Powell.",
  },
  parkside: {
    name: "Parkside",
    regions: [REGIONS.richmond],
    osmRelations: [2781687],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.parksideNb,
          southbound: ROUTE_VIDEOS.parksideSb,
        },
      },
    ],
    notes:
      "Very flat. The connections are either end are quite bad and there's nothing in the middle. It can be hard to follow north of Granville. At the north end, you cannot cross Westminster Hwy, so will have to approach/leave via the eastbound shoulder.",
  },
  pattullo: {
    name: "Pattullo Bridge [Now Closed]",
    shortName: "Pattullo Bridge",
    regions: [REGIONS.newWestminster, REGIONS.surrey],
    osmRelations: [],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.pattulloNb,
          southbound: ROUTE_VIDEOS.pattulloSb,
        },
      },
    ],
    notes:
      "The former bridge which the stal̕əw̓asəm (Riverview) Bridge replaced. It's closed now, and was absolutely terrible.",
  },
  pender: {
    name: "Pender St",
    regions: [REGIONS.vancouver],
    osmRelations: [1657375],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.penderEb,
          westbound: ROUTE_VIDEOS.penderWb,
        },
      },
    ],
    notes:
      "A hill, lots of cars. The painted lanes are beside the curb. Before Dunsmuir was a bike route, the whole of Pender was the only east-west bike route around here (mostly just a shared lane with heavy traffic). Now only the painted portion remains as a bike route.",
  },
  pinetree: {
    name: "Pinetree Way",
    regions: [REGIONS.coquitlam],
    osmRelations: [],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.pinetreeNb,
          southbound: ROUTE_VIDEOS.pinetreeSb,
        },
      },
    ],
    notes:
      "The south portion is a relatively flat MUP through a fairly busy area, with many sections which indicate separation between cyclists and pedestrians, but most pedestrians seem unaware of this. The north portion is a gentle climb along a park.",
  },
  pittRiverBridge: {
    name: "Pitt River Bridge",
    regions: [REGIONS.portCoquitlam, REGIONS.pittMeadows],
    osmRelations: [3070992],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.pittRiverBridgeEb,
          westbound: ROUTE_VIDEOS.pittRiverBridgeWb,
        },
      },
    ],
    notes:
      "Surprisingly wide. The switch-back at the west end is annoying. The unofficial gravel path at the east end is not recommended.",
  },
  pocoTrail: {
    name: "Traboulay PoCo Trail",
    shortName: "PoCo Trail",
    regions: [REGIONS.portCoquitlam],
    osmRelations: [2583320],
    isIncomplete: true,
    legs: [
      { name: "South Pitt River", videos: { eastbound: ROUTE_VIDEOS.pocoEb } },
    ],
    notes:
      "This route extends in a big loop, through Colony Farm, Gates Park, Hyde Creek Nature Reserve, the Deboville Slough, and along the Pitt River. The Pitt River portion is flat, and in many places you'd be better off taking the road as the trail is narrow, plus the CPR crossing area is of low quality and confusing.",
  },
  portMannBridge: {
    name: "Port Mann Bridge",
    regions: [REGIONS.coquitlam, REGIONS.surrey],
    osmRelations: [5333528],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.portMannEB,
          westbound: ROUTE_VIDEOS.portMannWB,
        },
      },
    ],
    notes:
      "A long climb going eastbound. It can get very windy. The connections at the north end are quite bad, United Blvd has some terrible bits and Lougheed Hwy is mostly terrible.",
  },
  portRoyalRiverTrail: {
    name: "Port Royal River Trail",
    shortName: "Port Royal River T.",
    regions: [REGIONS.newWestminster],
    osmRelations: [18549849],
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.portRoyalEb } }],
    notes: "Flat, varying surface quality.",
  },
  portside: {
    name: "Portside",
    regions: [REGIONS.vancouver],
    osmRelations: [162137],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.portsideEb,
          westbound: ROUTE_VIDEOS.portsideWb,
        },
      },
    ],
    notes:
      "Some hills, too much traffic at times. The road surface varies a lot (Wall St and Bridgeway have bad sections). The city would like to continue this west along Powell to McLean, but re-allocating space is tricky. The city is also currently planning to upgrade much of this route with more traffic calming and/or separated lanes.",
  },
  portsideGap: {
    name: "Portside Gap",
    isGap: true,
    regions: [REGIONS.vancouver],
    osmRelations: [],
    legs: [{ videos: { westbound: ROUTE_VIDEOS.portsideGapWb } }],
    notes:
      "The city would like to fill this gap along Powell between McLean and Wall, but re-allocating space is tricky. Currently, outside of rush hour, it can be ridden westbound, but eastbound is very bad due to needing to turn left onto Water.",
  },
  powell: {
    name: "Powell",
    regions: [REGIONS.vancouver],
    osmRelations: [],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.powellEb,
          westbound: ROUTE_VIDEOS.powellWb,
        },
      },
    ],
    notes:
      "A gentle hill for the overpass. The east block is a shared use path. The city would like to extend this east to Water St.",
  },
  princeEdward: {
    name: "Prince Edward",
    regions: [REGIONS.vancouver],
    osmRelations: [5343084],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.princeEdwardNb,
          southbound: ROUTE_VIDEOS.princeEdwardSb,
        },
      },
    ],
    notes:
      "Lots of hill. Traffic is light despite little calming (only at Sunset Park). Unfortunately there's no way to continue north or east at the north tip.",
  },
  queens: {
    name: "W Queens Rd",
    regions: [REGIONS.northVancouver],
    osmRelations: [],
    legs: [{ videos: { westbound: ROUTE_VIDEOS.wQueensWb } }],
    notes:
      "New 2026 (semi-)protected lanes connecting (almost) Edgemont Village to Delbrook Community Center. It will be extended further east in a future phase.",
  },
  queensboroughBridge: {
    name: "Queensborough Bridge",
    shortName: "Queensborough B.",
    regions: [REGIONS.newWestminster],
    osmRelations: [18612411],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.queensboroughBridgeNb,
          southbound: ROUTE_VIDEOS.queensboroughBridgeSb,
        },
      },
    ],
    notes:
      "There's nothing saying you need to use the right side, but it's awkward to pass cyclists/pedestrians so I wouldn't recommend it. However, the west end is much more convenient as it's the only direct connection away from Stewardson.",
  },
  queensbury: {
    name: "Queensbury Ave",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643974],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.queensburyNb,
          southbound: ROUTE_VIDEOS.queensburySb,
        },
      },
    ],
    notes:
      "Steep hill. The painted lanes are usually beside the curb, but sometimes there is car parking between you and the curb.",
  },
  railway: {
    name: "Railway Ave",
    regions: [REGIONS.richmond],
    osmRelations: [2781678],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.railwayNb,
          southbound: ROUTE_VIDEOS.railwaySb,
        },
      },
    ],
    notes:
      "Very flat. The painted lanes are beside the curb. Might as well use Railway Greenway, though that has a speed limit of 15 km/h, and briefly disappears in Steveston.",
  },
  railwayGreenway: {
    name: "Railway Greenway",
    regions: [REGIONS.richmond],
    osmRelations: [18553319],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.railwayGreenwayNb,
          southbound: ROUTE_VIDEOS.railwayGreenwaySb,
        },
      },
    ],
    notes:
      "Very flat. Unfortunately, there's a gap in Steveston and you need to either walk, or use the road. The speed limit is 15 km/h (which, like street speed limits, is never enforced), and it's shared with pedestrians, so the painted lanes on the road may be preferable to some.",
  },
  richards: {
    name: "Richards",
    regions: [REGIONS.vancouver],
    osmRelations: [1620214],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.richardsNb,
          southbound: ROUTE_VIDEOS.richardsSb,
        },
      },
    ],
    notes:
      "Steep hill at the north end, and also no connection to anything at the north end. Very similar to Hornby.",
  },
  ridgeway: {
    name: "Ridgeway",
    regions: [REGIONS.vancouver],
    osmRelations: [1612106],
    legs: [{ videos: { westbound: ROUTE_VIDEOS.ridgewayWb } }],
    notes:
      "An odd route with lots of hills. It mostly overlaps with various other routes (like Off Broadway and Midtown). It also splits into 2 branches between 22nd and Yew, which is not clearly signed - the north/east branch is more direct, but more confusing and less comfortable. The east section of the route, on 45th, has way too many cars using it.",
  },
  riverPkwy: {
    name: "River Pkwy",
    regions: [REGIONS.richmond],
    osmRelations: [18541281],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.riverPkwyNb,
          southbound: ROUTE_VIDEOS.riverPkwySb,
        },
      },
    ],
    notes:
      "Very flat. This brand new road replaces an old train track. Sadly, given that it was designed/built from scratch, the implementation is quite poor, with just flimsy posts separating you from cars. Use Middle Arm Trail instead.",
  },
  royalOak: {
    name: "Royal Oak",
    shortName: "Royal Oak",
    regions: [REGIONS.burnaby],
    osmRelations: [17259174],
    legs: [{ videos: { southbound: ROUTE_VIDEOS.royalOakSb } }],
    notes:
      "Very steep, but very quiet. Unfortunately, it doesn't quite take you all the way to Metrotown, BC Parkway, or any other useful destination/connection (besides the school).",
  },
  rumble: {
    name: "Rumble Street Urban Trail",
    shortName: "Rumble Urban Trail",
    regions: [REGIONS.burnaby],
    osmRelations: [16308937],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.rumbleEb,
          westbound: ROUTE_VIDEOS.rumbleWb,
        },
      },
    ],
    notes:
      "Gradual hill. For some reason there's a gap in the middle (even though there's plenty of space for a wide path) and you need to share the busy road with cars. Transitioning between the road and path at either end of this gap can be awkward. Generally, the intersections are bad, cars often block the crossing. The crossing signals won't automatically change, so you're essentially guaranteed to have to stop and press the buttons. And there are too many driveways along the path. Plus it doesn't connect to anything in Vancouver.",
  },
  rupert: {
    name: "Rupert St",
    regions: [REGIONS.vancouver],
    osmRelations: [1620947],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.rupertNb,
          southbound: ROUTE_VIDEOS.rupertSb,
        },
      },
    ],
    notes:
      "Very steep, right between parked cars and fast traffic (except north of Grandview Hwy which is beside the curb). Everything it connects to, besides Central Valley Greenway, is even worse. There is often a car parked at the end of the northbound lane.",
  },
  russBaker: {
    name: "Russ Baker Way",
    regions: [REGIONS.richmond],
    osmRelations: [2781708],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.russBakerNb,
          southbound: ROUTE_VIDEOS.russBakerSb,
        },
      },
    ],
    notes:
      "An uncomfortable highway shoulder beside fast traffic. Watch out for cars illegally using the shoulder to pass other cars. Use the Sea Island shared use path instead.",
  },
  stAndrews: {
    name: "St Andrews Ave",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643975],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.stAndrewsNb,
        },
      },
    ],
    notes:
      "Very steep at the south end, then gets flatter but still on a hill. The painted lane portions are parking-protected, which is nice.",
  },
  stGeorge: {
    name: "St George Rainway",
    regions: [REGIONS.vancouver],
    osmRelations: [19418698],
    legs: [
      {
        name: "Phases 1 & 2: 10th Ave <-> 6th Ave",
        videos: {
          northbound: ROUTE_VIDEOS.stGeorgeNb26,
          southbound: ROUTE_VIDEOS.stGeorgeSb,
        },
      },
      {
        name: "Phase 1: 8th Ave <-> 6th Ave",
        videos: { northbound: ROUTE_VIDEOS.stGeorgeNb },
      },
    ],
    notes:
      "A nice car-free/car-light street with rainwater infrastructure. Phase 1 opened July 2025. Phase 2 opened October 2026. Will eventually continue further south, hopefully to 14th/Prince Edward.",
  },
  stJohns: {
    name: "Saint Johns St Path",
    regions: [REGIONS.portMoody],
    osmRelations: [],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.stJohnsEb,
          westbound: ROUTE_VIDEOS.stJohnsWb,
        },
      },
    ],
    notes:
      "A new mostly-flat path as of 2024. The east-most block still looks/feels temporary.",
  },
  seaIslandConnector: {
    name: "Sea Island Connector",
    shortName: "Sea Island Conn.",
    regions: [REGIONS.richmond],
    osmRelations: [18549657],
    isOneWay: true,
    legs: [{ videos: { westbound: ROUTE_VIDEOS.seaIslandConnectorWb } }],
    notes:
      "A small climb out of Richmond, beside fast traffic. Still the second best way to access Sea Island, after No. 2 Rd Bridge.",
  },
  seaIslandPath: {
    name: "Sea Island Path",
    regions: [REGIONS.richmond],
    osmRelations: [18549650],
    legs: [
      {
        name: "No. 2 Rd Bridge <-> Templeton Station",
        videos: { northbound: ROUTE_VIDEOS.seaIslandPathNb },
      },
      {
        name: "Gilbert <-> Sea Island Center Station",
        videos: { northbound: ROUTE_VIDEOS.seaIslandPathSeaIslandCenterNb },
      },
    ],
    notes:
      "Very flat. Mostly quite good, some the sections under bridges can be quite low quality. At Templeton Station it turns into a regular sidewalk and it's not obvious that it's still a shared use path, but it is.",
  },
  seaIslandWay: {
    name: "Sea Island Way",
    regions: [REGIONS.richmond],
    osmRelations: [18549657],
    isOneWay: true,
    legs: [
      { videos: { eastbound: ROUTE_VIDEOS.seaIslandWayEb25 } },
      {
        name: "Moray Channel Bridge",
        videos: { eastbound: ROUTE_VIDEOS.seaIslandWayEb },
      },
    ],
    notes:
      "Relatively flat, beside fast traffic. Best to access from the path at Miller Rd. The bridge shoulder often has debris. I wouldn't recommend continuing beyond No. 3 Rd.",
  },
  seaside: {
    name: "Seaside",
    regions: [REGIONS.vancouver],
    osmRelations: [1905671],
    legs: [
      {
        name: "Coal Harbour",
        videos: {
          eastbound: ROUTE_VIDEOS.seasideCoalHarbourEb,
          westbound: ROUTE_VIDEOS.seasideCoalHarbourWb,
        },
      },
      {
        name: "Stanley Park (One-way)",
        videos: { counterclockwise: ROUTE_VIDEOS.seasideStanleyPark },
      },
      { name: "West End (Closed)", videos: {} },
      {
        name: "False Creek",
        videos: {
          clockwise: ROUTE_VIDEOS.seasideFalseCreekCw,
          counterclockwise: ROUTE_VIDEOS.seasideFalseCreekCcw,
        },
      },
      {
        name: "Kitsilano",
        videos: {
          eastbound: ROUTE_VIDEOS.seasideKitsEb,
          westbound: ROUTE_VIDEOS.seasideKitsWb,
        },
      },
      {
        name: "Jericho & Spanish Banks",
        videos: {
          eastbound: ROUTE_VIDEOS.seasideJerichoEb,
          westbound: ROUTE_VIDEOS.seasideJerichoWb,
        },
      },
      {
        name: "Laurel Landbridge",
        videos: { northbound: ROUTE_VIDEOS.laurelLandbridgeNb },
      },
    ],
    notes:
      "Flat. Includes the well-known Seawall. There are some brief sections on quiet roads (in Kitsilano). Besides Jericho & Spanish Banks, the majority has separation from pedestrians. Can get crowded at times when sunny. A portion near Science World was re-built in 2025 due to structural problems with the deck. Canyon Creek, at Spanish Banks, was re-built in 2025.",
  },
  seasideBypass: {
    name: "Seaside Bypass",
    regions: [REGIONS.vancouver],
    osmRelations: [
      14889334, 11036159, 4793432, 1620215, 4783121, 1620213, 1620210, 1657427,
    ],
    legs: [
      {
        name: "Beach",
        videos: {
          eastbound: ROUTE_VIDEOS.seasideBypassBeachEb,
          westbound: ROUTE_VIDEOS.seasideBypassBeachWb,
        },
      },
      {
        name: "Pacific/Expo",
        videos: {
          eastbound: ROUTE_VIDEOS.seasideBypassPacificEb,
          westbound: ROUTE_VIDEOS.seasideBypassExpoWb25,
        },
      },
      {
        name: "Pacific/Expo (Old)",
        videos: {
          westbound: ROUTE_VIDEOS.seasideBypassExpoWb,
        },
      },
      {
        name: "False Creek South",
        videos: {
          eastbound: ROUTE_VIDEOS.seasideBypassFalseCreekSouthEb,
          westbound: ROUTE_VIDEOS.seasideBypassFalseCreekSouthWb,
        },
      },
      { name: "York & 3rd", videos: {} },
      {
        name: "NW Marine & 4th",
        videos: {
          eastbound: ROUTE_VIDEOS.seasideBypassMarine4thEb,
          westbound: ROUTE_VIDEOS.seasideBypassMarine4thWb,
        },
      },
      {
        name: "Whyte",
        videos: {
          eastbound: ROUTE_VIDEOS.seasideBypassWhyteEb,
          westbound: ROUTE_VIDEOS.seasideBypassWhyteWb,
        },
      },
    ],
    notes:
      "A faster, more direct, slightly hillier, less comfortable alternative to Seaside. It is not signed very well. The parts with a busy shared lane (Marine, 4th, Quebec) are unpleasant, and it's beside parked cars for much of Pacific, but the rest is mostly pretty good. The gap between Beach/Jervis and Thurlow has been filled with a protected lane (eastbound/uphill only) as of 2025.",
  },
  seaToRiver: {
    name: "Sea to River",
    regions: [REGIONS.burnaby],
    osmRelations: [1568640],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.seaToRiverNb,
          southbound: ROUTE_VIDEOS.seaToRiverSb,
        },
      },
      {
        name: "Alternate route along Willingdon Heights Park",
        videos: { northbound: ROUTE_VIDEOS.willingdonHeightsNb },
      },
    ],
    notes:
      "This route varies a lot in comfort and clarity, but is usually very hilly. It's not clear where it ends at the south end, nor how you're intended to connect to Glenlyon Urban Trail - either a steep low quality muddy path, or an alley plus busy road. The worst part is Patterson; at Central Park, you can use the shared path around the park instead, and north of Kingsway you can use Inman instead - but Inman has no connections at Kingsway so it's not practical (and is further). The section between Dawson and 1st was quite confusing and bad, but was being improved in late 2024.",
  },
  seaview: {
    name: "Seaview",
    regions: [REGIONS.westVancouver],
    osmRelations: [],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.seaviewEb,
          westbound: ROUTE_VIDEOS.seaviewWb,
        },
      },
    ],
    notes:
      "A nice flat path, formerly a train track (which now goes through a tunnel instead). Tends to have plenty of dogs. The east end is only accessible via a steep gravel hill (with optional stairs), and only connects to Marine Dr.",
  },
  secondNarrowsBridge: {
    name: "Second Narrows Bridge",
    shortName: "Second Narrows Br.",
    regions: [REGIONS.vancouver, REGIONS.northVancouver],
    osmRelations: [3049298],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.secondNarrowsNb,
          southbound: ROUTE_VIDEOS.secondNarrowsSb,
        },
      },
    ],
    notes:
      "Trucks on the road will sometimes buffer you with wind and dust, and the climb is long, but besides that it's alright. The switchbacks arriving in Vancouver force you to slow down. The adjacent Skeena tunnel in Vancouver is very narrow.",
  },
  seventh: {
    name: "Seventh St",
    regions: [REGIONS.newWestminster],
    osmRelations: [],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.seventhNwNb,
          southbound: ROUTE_VIDEOS.seventhNwSb,
        },
      },
    ],
    notes:
      "New as of early 2026, extending Agnes, but unfortunately not connecting to any other routes at all. The first few blocks at the south end are quite steep.",
  },
  sfuPaths: {
    name: "Simon Fraser University Paths",
    shortName: "SFU Paths",
    regions: [REGIONS.burnaby],
    osmRelations: [3070991],
    legs: [
      {
        name: "Burnaby Mountain Parkway",
        videos: { eastbound: ROUTE_VIDEOS.burnabyMtnPathEb },
      },
      {
        name: "University Drive West",
        videos: { westbound: ROUTE_VIDEOS.universityDrWPathWb },
      },
      {
        name: "Gaglardi Way",
        videos: { northbound: ROUTE_VIDEOS.gaglardiPathNb },
      },
      {
        name: "South Campus Road",
        videos: { westbound: ROUTE_VIDEOS.sCampusPathNWb },
      },
      {
        name: "South Campus Road Lane",
        videos: { westbound: ROUTE_VIDEOS.sCampusEb },
      },
      {
        name: "Greenhouse Lane/Nelson Way",
        videos: {
          eastbound: ROUTE_VIDEOS.greenhousePathEb,
          westbound: ROUTE_VIDEOS.greenhousePathWb,
        },
      },
      {
        name: "University Drive East",
        videos: { westbound: ROUTE_VIDEOS.universityDrEPathWb },
      },
    ],
    notes:
      "Almost entirely shared use paths, with plenty of hills. Unfortunately they don't quite connect to each other except at Gaglardi.",
  },
  shellRoadTrail: {
    name: "Shell Rd Trail",
    regions: [REGIONS.richmond],
    osmRelations: [1622328],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.shellNb,
          southbound: ROUTE_VIDEOS.shellSb,
        },
      },
    ],
    notes:
      "Very flat, and feels more like a pedestrian trail which bikes are allowed to use. The north end abruptly ends, forcing you onto the busy road.",
  },
  smithe: {
    name: "Smithe St",
    regions: [REGIONS.vancouver],
    osmRelations: [15967766],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.smitheEb,
          westbound: ROUTE_VIDEOS.cambieBridgeSmitheNb,
        },
      },
    ],
    notes:
      "Very hilly. Originally just a one-way connection from the Cambie Bridge to Richards, a 'quick build' 2-way extension to Haro at Thurlow was added around 2022. The lights timing is designed for cars going uphill, and don't work well for cyclists in either direction.",
  },
  southDyke: {
    name: "South Dyke Rd",
    regions: [REGIONS.newWestminster],
    osmRelations: [18549662],
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.southDykeEb } }],
    notes:
      "Very flat and mostly quiet since cars cannot connect with Derwent - bikes can, it has a shoulder.",
  },
  southeast: {
    name: "Southeast",
    regions: [REGIONS.burnaby],
    osmRelations: [154421],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.southeastEb,
          westbound: ROUTE_VIDEOS.southeastWb,
        },
      },
    ],
    notes:
      "Some minor hills. The east portion is quite bad, and only connects to Cariboo. The west block, between BC Parkway and Griffiths Dr, was upgraded in 2024. Gets busy around Mary St during school start/end.",
  },
  spiritTrail: {
    name: "Spirit Trail",
    regions: [REGIONS.westVancouver, REGIONS.northVancouver],
    osmRelations: [1153151],
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.spiritTrailEb } }],
    notes:
      "Mostly quite flat, though the Moodyville section is high up, and the portion just west of here has a few brief branches which can be confusing. The shipyards section get very busy with pedestrians. Harbourside construction will (apparently) last until 2025. There are plans to extend the trail all the way to Deep Cove, but the route has not been determined.",
  },
  stalewasem: {
    name: "stal̕əw̓asəm (Riverview) Bridge",
    shortName: "stal̕əw̓asəm Bridge",
    regions: [REGIONS.newWestminster, REGIONS.surrey],
    osmRelations: [164401],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.stalewasemEastNb, // to refilm
          southbound: ROUTE_VIDEOS.stalewasemWestSb,
        },
      },
      {
        name: "Under the south end",
        videos: { northbound: ROUTE_VIDEOS.stalewasemSouthUnderNb },
      },
      {
        name: "Initial temporary two-way east MUP during construction",
        videos: {
          northbound: ROUTE_VIDEOS.stalewasemEastNb,
          southbound: ROUTE_VIDEOS.stalewasemEastSb,
        },
      },
    ],
    notes:
      "A new bridge which replaces the (terrible) Pattullo Bridge, with MUPs on both sides. The east MUP opened in June 2026, the west MUP opened in October 2026. Initially the east MUP was two-way, but now that both sides are open, they're both one-way, which is inconvenient.",
  },
  stanleyParkLoop: {
    name: "Stanley Park Loop",
    regions: [REGIONS.vancouver],
    osmRelations: [1905671],
    isOneWay: true,
    legs: [
      {
        name: "Seawall",
        videos: { counterclockwise: ROUTE_VIDEOS.seasideStanleyPark },
      },
      {
        name: "Lost Lagoon",
        videos: {
          eastbound: ROUTE_VIDEOS.lostLagoonEb,
          westbound: ROUTE_VIDEOS.lostLagoonWb,
        },
      },
    ],
    notes:
      "Very flat. Several narrow points where you might get stuck behind slower cyclists, and a few dismount points.",
  },
  stevestonHwy: {
    name: "Steveston Hwy Path",
    regions: [REGIONS.richmond],
    osmRelations: [18540945],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.stevestonEb,
          westbound: ROUTE_VIDEOS.stevestonWb,
        },
      },
    ],
    notes:
      "Very flat. Finished in 2025. Might eventually be extended to No. 5 Rd.",
  },
  sunrise: {
    name: "Sunrise",
    regions: [REGIONS.vancouver],
    osmRelations: [164344],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.sunriseNb,
          southbound: ROUTE_VIDEOS.sunriseSb,
        },
      },
    ],
    notes:
      "Several steep hills. There are multiple busy/uncomfortable sections, such as Elliott St, Earles St, and (parts of) Slocan St. You can skip around Earles St via Wales Duchess.",
  },
  tatlow: {
    name: "Tatlow",
    regions: [REGIONS.northVancouver],
    osmRelations: [1643976],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.tatlowNb,
          southbound: ROUTE_VIDEOS.tatlowSb,
        },
      },
    ],
    notes:
      "Very flat. A brief protected lane to avoid the parking lot at the park. The route ends at Marine but you can continue north then turn left to access Lions Gate Village or Capilano Rd.",
  },
  templeton: {
    name: "Templeton St",
    regions: [REGIONS.richmond],
    osmRelations: [18545807],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.templetonNb,
          southbound: ROUTE_VIDEOS.templetonSb,
        },
      },
    ],
    notes:
      "A mild hill over the skytrain. Quite busy with several slip lanes, which makes it uncomfortable. Connecting to/from Templeton Station Rd or the path south of Miller is not the most intuitive.",
  },
  terminalPath: {
    name: "Terminal Ave Path", // Northern?
    regions: [REGIONS.vancouver],
    osmRelations: [17543390],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.terminalEb,
          westbound: ROUTE_VIDEOS.terminalWb,
        },
      },
    ],
    notes:
      "A short, flat path - but there is no way to connect to any other bike routes! You need to ride on Main St or Terminal Ave to enter/exit the area, both of which are terrible.",
  },
  thunderbird: {
    name: "Thunderbird Blvd/Osoyoos Cr",
    shortName: "Thunderbird Blvd",
    regions: [REGIONS.ubc],
    osmRelations: [14919129, 14923619],
    legs: [
      {
        videos: {
          westbound: ROUTE_VIDEOS.thunderbirdOsoyoosWb,
        },
      },
    ],
    notes:
      "A mild hill at the west end. The only designated connection from Thunderbird Blvd is around Osoyoos Cr, which is a bit indirect. You could continue east on Fairview Pl, but there are chains fully blocking the road at one point, requiring a dismount. It appears a connection to University Blvd may be added along Ortona Rd.",
  },
  transCanadaHwy: {
    name: "Trans Canada Hwy",
    isIncomplete: true,
    regions: [REGIONS.westVancouver],
    osmRelations: [1155738],
    legs: [
      {
        name: "West Vancouver",
        videos: {
          eastbound: ROUTE_VIDEOS.transCanadaHwyEb,
          westbound: ROUTE_VIDEOS.transCanadaHwyWb,
        },
      },
    ],
    notes:
      "Many hills. Bikes are banned from many portions of this highway through Metro Vancouver, but they are allowed in West Vancouver - you cannot continue east beyond Capilano Rd though. The West Vancouver portion is quite bad - occasionally the shoulder almost completely disappears at an on-/off-ramp, or is full of branches/gravel/debris. Marine Dr is probably better. At the west end, you should connect with Horseshoe Bay Dr rather than directly with Sea-to-Sky Highway (it rejoins it later).",
  },
  transCanadaTrail: {
    name: "Trans Canada Trail",
    isIncomplete: true,
    regions: [REGIONS.vancouver, REGIONS.burnaby],
    osmRelations: [1591195],
    legs: [
      {
        name: "Burnaby Heights & Capitol Hill",
        videos: { westbound: ROUTE_VIDEOS.transCanadaTrailBurnabyWb },
      },
    ],
    notes:
      "This is a route across Canada. In Metro Vancouver, many portions overlap with other routes (so I haven't properly mapped it all out) and other portions it only exists for pedestrians (for example, at Sperling Ave near Hastings, you need to use the sidewalk). I've only mapped out the most connected/useful section, in Burnaby.",
  },
  united: {
    name: "United Blvd",
    regions: [REGIONS.coquitlam],
    osmRelations: [3256685],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.unitedEB,
          westbound: ROUTE_VIDEOS.unitedWB,
        },
      },
    ],
    notes:
      "Either end is a MUP with very few pedestrians, but the middle has a very uncomfortable segment on United Blvd itself, as well as some quieter side streets. MUPs are being added east of King Edward St, but not all the way to Brigantine it seems, unfortunately.",
  },
  university: {
    name: "University Blvd",
    regions: [REGIONS.ubc],
    osmRelations: [14893066],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.universityEb,
          westbound: ROUTE_VIDEOS.universityWb,
        },
      },
    ],
    notes:
      "Mostly flat-ish. The west portion is mostly pedestrianized and gets crowded during classes. The painted east portion is beside the curb.",
  },
  universityDrE: {
    name: "University Dr E",
    regions: [REGIONS.burnaby],
    osmRelations: [],
    isOneWay: true,
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.universityDrEEb } }],
    notes:
      "A shoulder beside fast traffic, up a bit of a hill. Abruptly ends without connecting to anything. Better to use the adjacent shared use path anyway.",
  },
  uptownDowntown: {
    name: "Uptown/Downtown",
    regions: [REGIONS.newWestminster],
    osmRelations: [18549859],
    legs: [{ videos: { southbound: ROUTE_VIDEOS.uptownDowntownSb } }],
    notes:
      "Unclear if this route has a name, but signs point you to 'Uptown' or 'Downtown' depending on the direction of travel. The south half is a steep hill.",
  },
  valley: {
    name: "Valley",
    regions: [REGIONS.vancouver],
    osmRelations: [164323],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.valleyNb,
          southbound: ROUTE_VIDEOS.valleySb,
        },
      },
    ],
    notes:
      "The middle is very flat, but either end has hills. A steep hill up 33rd Ave to connect with the Arbutus Greenway at the south end. No traffic calming, but quiet.",
  },
  victory: {
    name: "Victory",
    regions: [REGIONS.burnaby],
    osmRelations: [154424],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.victoryEb,
          westbound: ROUTE_VIDEOS.victoryWb,
        },
      },
    ],
    notes:
      "Some minor hills. No traffic calming, and almost every major road crossing just has a stop sign, so you can get stuck waiting forever. Rumble St Urban Trail is an alternative.",
  },
  walesDuchess: {
    name: "Wales Duchess",
    regions: [REGIONS.vancouver],
    osmRelations: [13704762],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.walesDuchessNb,
          southbound: ROUTE_VIDEOS.walesDuchessSb,
        },
      },
    ],
    notes:
      "Some minor hills. 'Built' as an alternative to Earles St, which is part of Midtown and Sunrise. Pedestrians often walk in the path along Kingsway. It should definitely access 29th Ave Station via Duchess St, but instead goes way out of the way to Todd St - especially annoying if you want to use Sunrise.",
  },
  water: {
    name: "Water St",
    regions: [REGIONS.vancouver],
    osmRelations: [19869442],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.waterEb,
          westbound: ROUTE_VIDEOS.waterWb,
        },
      },
    ],
    notes:
      "Bike 'infrastructure' (mostly paint) added May 2025 as part of car-free days pilot for summer 2025.",
  },
  waterfront: {
    name: "Waterfront St",
    regions: [REGIONS.vancouver],
    osmRelations: [18184987],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.waterfrontEb,
          westbound: ROUTE_VIDEOS.waterfrontWb,
        },
      },
    ],
    notes:
      "A wide road which encourages high speeds. Very flat, besides the overpass at the east end. The west portion is under the convention center and can be very dark. Unfortunately, its the only water-adjacent east-west connection here - Dunsmuir is far away, and up a steep hill.",
  },
  wesbrook: {
    name: "Wesbrook Mall",
    regions: [REGIONS.ubc],
    osmRelations: [14923671],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.wesbrookNb,
          southbound: ROUTE_VIDEOS.wesbrookSb,
        },
      },
    ],
    notes:
      "Mostly flat, minor hill to the south. Some of the painted lanes are beside parked cars. The north portion was partially upgraded around 2022, but is far from perfect. The south portion can be uncomfortable at times.",
  },
  westDyke: {
    name: "West Dyke Trail",
    regions: [REGIONS.richmond],
    osmRelations: [2588495],
    legs: [{ videos: { northbound: ROUTE_VIDEOS.westDykeNb } }],
    notes:
      "Very flat, but the surface is gravel and varies a bit in quality. There's no clear signage on how to connect to other bike routes in Steveston at the south end.",
  },
  westMall: {
    name: "West Mall",
    regions: [REGIONS.ubc],
    osmRelations: [14892506, 14892507],
    legs: [{ videos: { southbound: ROUTE_VIDEOS.westMallSb } }],
    notes: "Flat and direct. There seems to always be light traffic.",
  },
  westminsterHwy: {
    name: "Westminster Hwy",
    regions: [REGIONS.richmond],
    osmRelations: [2781669],
    legs: [{ videos: { westbound: ROUTE_VIDEOS.westminsterWb } }],
    notes:
      "Very flat. The only east-west connection. The painted lanes are beside the curb. The middle section is a reasonably nice shared use path. The west section is a standard shoulder. The shoulders in the east section are much less comfortable; westbound you are sandwiched between two highways. The East-West Connector overpass is quite bad.",
  },
  westportMathers: {
    name: "Westport/Southridge/Westmount/Mathers+",
    shortName: "Westport/Mathers+",
    regions: [REGIONS.westVancouver],
    osmRelations: [11737899],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.westportMathersEb,
          westbound: ROUTE_VIDEOS.westportMathersWb,
        },
      },
    ],
    notes:
      "One of three ways to get to Horseshoe Bay, though it doesn't actually go all the way. Lots of steep hills, though the uphill sections tend to be a painted lane. The painted lanes are beside the curb. Lots of turns, but the signs are mostly well-placed at intersections - though the route has no name and it's just a picture of a bike so you can't distinguish which way to go when it intersects another bike route.",
  },
  williams: {
    name: "Williams Rd",
    regions: [REGIONS.richmond],
    osmRelations: [2781666],
    legs: [{ videos: { eastbound: ROUTE_VIDEOS.williamsEb } }],
    notes:
      "Very flat, lots of traffic. The only full east-west connection in south Richmond unfortunately. It's not great. The painted lanes are beside the curb.",
  },
  willingdonLinear: {
    name: "Willingdon Linear Park Urban Trail",
    shortName: "Willingdon L. Park",
    regions: [REGIONS.burnaby],
    osmRelations: [19801416],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.willingdonLinearNb,
          southbound: ROUTE_VIDEOS.willingdonLinearSb,
        },
      },
    ],
    notes:
      "A gentle hill. The city slowly bought all the corner lots over decades then added this path. It may host a skytrain above it in the distant future. Unfortunately, neither end properly connects to other bike routes - going south, you'll be stuck at the end on the wrong side of the road.",
  },
  willingdon: {
    name: "Willingdon Urban Trail",
    shortName: "Willingdon Trail",
    regions: [REGIONS.burnaby],
    osmRelations: [2585116],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.willingdonNb,
          southbound: ROUTE_VIDEOS.willingdonSb,
        },
      },
    ],
    notes:
      "Some hills. The section by the gas station at Canada Way is silly. Drivers at Costco will probably block the path. The crossing signals won't automatically change, so you're essentially guaranteed to have to stop and press the buttons.",
  },
  windermere: {
    name: "Windermere",
    regions: [REGIONS.vancouver],
    osmRelations: [5422563],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.windermereNb,
          southbound: ROUTE_VIDEOS.windermereSb,
        },
      },
    ],
    notes:
      "A short, flat connection to Hastings Park and the PNE. The city plans to extend this southwards, initially on Lillooet to create a 'greenway' called the Eastside Crosscut (though it will be almost entirely on-street).",
  },
  windsor: {
    name: "Windsor",
    regions: [REGIONS.vancouver],
    osmRelations: [164334],
    legs: [
      {
        videos: {
          northbound: ROUTE_VIDEOS.windsorNb,
          southbound: ROUTE_VIDEOS.windsorSb,
        },
      },
    ],
    notes: "The north portion is a steady hill, steep at first.",
  },
  woodwardsSaunders: {
    name: "Woodwards/Saunders",
    shortName: "Woodwards",
    regions: [REGIONS.richmond],
    osmRelations: [17485017, 18641001],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.woodwardsSaundersEb,
          westbound: ROUTE_VIDEOS.woodwardsSaundersWb,
        },
      },
    ],
    notes:
      "Very flat. Too much traffic between Railway Ave and No. 2 Rd. It's an alley between Gilbert Rd and No. 3 Rd, with a brief narrow path.",
  },
  york: {
    name: "York",
    regions: [REGIONS.vancouver],
    osmRelations: [4793432],
    legs: [
      {
        videos: {
          eastbound: ROUTE_VIDEOS.yorkEb,
          westbound: ROUTE_VIDEOS.yorkWb,
        },
      },
    ],
    notes:
      "A short steep hill at the west and, and a gradual hill in the middle. Quiet.",
  },
  yukon: {
    name: "Yukon",
    regions: [REGIONS.vancouver],
    osmRelations: [164346],
    legs: [{ videos: { southbound: ROUTE_VIDEOS.yukonSb } }],
    notes:
      "A long hill, steep at times. Plenty of traffic north of 12th unfortunately. The painted lanes are often beside parked cars. A bit annoying to cross Broadway during the subway construction. The crossing/intersections at King Edward Ave were upgraded around 2023.",
  },
};
