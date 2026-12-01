import {
  NO_3_BROWNGATE_E,
  NO_3_BROWNGATE_NE,
  NO_3_BROWNGATE_SE,
} from "../intersections";
import { ROUTES } from "../routes";
import { ROUTE_VIDEOS } from "../videos/routes";

const EB_TRACK_START = [49.18281, -123.13533];
const WB_TRACK_START = [49.18294, -123.13515];
const HAZELBRIDGE_BROWNGATE_E = [49.18292, -123.13322];
const BROWN_ODLIN = [49.18219, -123.13085];
const SEXSMITH_LANE_W_ODLIN = [49.18211, -123.12883];
const ODLIN_PARK_W = [49.18177, -123.11284];
const ODLIN_PARK_E = [49.18176, -123.11094];

export const ODLIN = [
  {
    description: "browngate continuation to no. 3",
    type: "shared",
    undesignated: true,
    videoIds: [ROUTE_VIDEOS.odlinWb.id],
    positions: [
      NO_3_BROWNGATE_E,
      [49.18285, -123.13544],
      [49.18286, -123.13527],
      [49.18291, -123.13499],
      [49.18293, -123.13479],
      [49.18293, -123.13347],
      HAZELBRIDGE_BROWNGATE_E,
    ],
  },

  {
    routeNames: [ROUTES.odlin.name],
    description: "browngate eb 1",
    type: "shared",
    oneWay: "recommended",
    positions: [NO_3_BROWNGATE_SE, [49.18282, -123.13543], EB_TRACK_START],
  },
  {
    routeNames: [ROUTES.odlin.name],
    description: "browngate eb 2",
    type: "dedicated",
    oneWay: "required",
    positions: [
      EB_TRACK_START,
      [49.18283, -123.13519],
      [49.18285, -123.13506],
      [49.18287, -123.1349],
      [49.18288, -123.13474],
      [49.18287, -123.13361],
      [49.18291, -123.13334],
      HAZELBRIDGE_BROWNGATE_E,
    ],
  },
  {
    routeNames: [ROUTES.odlin.name],
    description: "browngate wb 1",
    type: "painted",
    oneWay: "required",
    positions: [
      HAZELBRIDGE_BROWNGATE_E,
      [49.18301, -123.13332],
      [49.18298, -123.13364],
      [49.18298, -123.13386],
      [49.183, -123.13396],
      [49.183, -123.1346],
      [49.18299, -123.13464],
      [49.18298, -123.13482],
      [49.18297, -123.13499],
      WB_TRACK_START,
    ],
  },
  {
    routeNames: [ROUTES.odlin.name],
    description: "browngate wb 2",
    type: "dedicated",
    oneWay: "required",
    positions: [
      WB_TRACK_START,
      [49.18292, -123.13528],
      [49.18291, -123.13542],
      [49.18291, -123.13634],
      NO_3_BROWNGATE_NE,
    ],
  },
  {
    routeNames: [ROUTES.odlin.name],
    description: "browngate and brown",
    type: "quiet",
    videoIds: [ROUTE_VIDEOS.odlinWb.id],
    positions: [HAZELBRIDGE_BROWNGATE_E, [49.18293, -123.13088], BROWN_ODLIN],
  },
  {
    routeNames: [ROUTES.odlin.name],
    description: "brown path",
    type: "mixed",
    videoIds: [ROUTE_VIDEOS.odlinWb.id],
    positions: [BROWN_ODLIN, [49.18216, -123.12892], SEXSMITH_LANE_W_ODLIN],
  },
  {
    routeNames: [ROUTES.odlin.name],
    description: "brown path to odlin park",
    type: "quiet",
    videoIds: [ROUTE_VIDEOS.odlinWb.id],
    positions: [
      SEXSMITH_LANE_W_ODLIN,
      [49.1821, -123.12702],
      [49.18167, -123.12701],
      [49.18166, -123.12683],
      [49.18175, -123.12605],
      [49.18175, -123.12456], // GARDEN_CITY
      [49.18176, -123.11815],
      [49.18177, -123.11402],
      ODLIN_PARK_W,
    ],
  },
  {
    routeNames: [ROUTES.odlin.name],
    description: "odlin park",
    type: "mixed",
    videoIds: [ROUTE_VIDEOS.odlinWb.id],
    positions: [ODLIN_PARK_W, [49.18176, -123.11187], ODLIN_PARK_E],
  },
  {
    routeNames: [ROUTES.odlin.name],
    description: "odlin park to end",
    type: "quiet",
    videoIds: [ROUTE_VIDEOS.odlinWb.id],
    videoIdsStartAtEnd: [ROUTE_VIDEOS.odlinWb.id],
    positions: [ODLIN_PARK_E, [49.18177, -123.10607], [49.18177, -123.10499]],
  },
];
