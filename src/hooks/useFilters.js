import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import {
  ELEVATIONS,
  DIRECTIONS,
  TYPES,
  normalizeElevation,
  normalizeType,
} from "../utils/segmentTypes";
import {
  getAugmentedRouteVideo,
  getRouteVideo,
  getUpgradeVideo,
} from "../utils/videos";
import { getAugmentedRoute, getRoute } from "../utils/routes";
import { useIncompleteVideoView } from "./useIncompleteVideoView";

const updateSearchParams = (searchParams, keyValues) => {
  Object.entries(keyValues).forEach(([key, value]) => {
    if (value) {
      searchParams.set(key, encodeURIComponent(value));
    } else {
      searchParams.delete(key);
    }
  });
  window.history.replaceState(
    {},
    "",
    `${window.location.pathname}${
      searchParams.size === 0 ? "" : "?"
    }${searchParams}`,
  );
};

const filterReducer = (state, action) => {
  switch (action.type) {
    case "select-route":
      if (state.selectedRouteName === action.routeName) {
        return initialFilters(new URLSearchParams());
      } else {
        return {
          ...state,
          selectedRouteName: action.routeName,
          selectedVideoId: null,
          selectedUpgradeId: null,
        };
      }

    case "select-video":
      if (state.selectedVideoId === action.videoId) {
        return { ...state, selectedVideoId: null };
      } else {
        return {
          ...state,
          selectedVideoId: action.videoId,
          selectedUpgradeId: null,
        };
      }

    case "select-route-video":
      return {
        ...state,
        selectedRouteName: action.routeName,
        selectedVideoId: action.videoId,
        selectedUpgradeId: null,
      };

    case "select-upgrade":
      if (state.selectedUpgradeId === action.upgradeId) {
        return { ...state, selectedUpgradeId: null };
      } else {
        return {
          ...state,
          selectedRouteName: null,
          selectedVideoId: null,
          selectedUpgradeId: action.upgradeId,
        };
      }

    case "reset":
      return initialFilters(new URLSearchParams());
  }
};

const initialFilters = (searchParams) => {
  const selectedRouteName =
    getRoute(decodeURIComponent(searchParams.get("route")))?.name || null;
  const selectedVideoId =
    getRouteVideo(decodeURIComponent(searchParams.get("video")))?.id || null;
  const selectedUpgradeId =
    getUpgradeVideo(decodeURIComponent(searchParams.get("upgrade")))?.id ||
    null;

  return {
    selectedRouteName,
    selectedVideoId: selectedRouteName ? selectedVideoId : null,
    selectedUpgradeId: selectedRouteName ? null : selectedUpgradeId,
  };
};

const filtersReducer = (state, action) => {
  switch (action.type) {
    case "reset":
      return defaultFilters(true);

    case "toggle":
      switch (action.characteristic) {
        case "type": {
          const newTypes = { ...state.types };
          newTypes[action.key] = !newTypes[action.key];
          return { ...state, types: newTypes };
        }

        case "direction": {
          const newDirections = { ...state.directions };
          newDirections[action.key] = !newDirections[action.key];
          return { ...state, directions: newDirections };
        }

        case "elevation": {
          const newElevations = { ...state.elevations };
          newElevations[action.key] = !newElevations[action.key];
          return { ...state, elevations: newElevations };
        }

        case "video": {
          return { ...state, videos: action.value };
        }

        default:
          return state;
      }

    case "toggle-all": {
      const key = `${action.characteristic}s`;
      const areAllOn = Object.values(state[key]).every((b) => b);
      const newCharacteristic = defaultFilters(!areAllOn)[key];
      return { ...state, [key]: newCharacteristic };
    }

    default:
      return state;
  }
};

const defaultFilters = (allOn) => ({
  types: TYPES.reduce((acc, t) => ({ ...acc, [t.key]: !!allOn }), {}),
  directions: DIRECTIONS.reduce((acc, d) => ({ ...acc, [d.key]: !!allOn }), {}),
  elevations: ELEVATIONS.reduce((acc, e) => ({ ...acc, [e.key]: !!allOn }), {}),
  videos: undefined, // using true, false, and undefined is probably a bad idea...
});

export default function useFilters() {
  // search params
  const searchParams = useMemo(
    () => new URLSearchParams(window.location.search),
    [],
  );

  // interactions

  const [highlightedRouteName, setHighlightedRouteName] = useState(null);
  const [highlightedUpgradeId, setHighlightedUpgradeId] = useState(null);
  const [
    { selectedRouteName, selectedVideoId, selectedUpgradeId },
    dispatchSelected,
  ] = useReducer(filterReducer, searchParams, initialFilters);

  useEffect(() => {
    updateSearchParams(searchParams, {
      route: selectedRouteName,
      video: selectedVideoId,
      upgrade: selectedUpgradeId,
    });
  }, [searchParams, selectedRouteName, selectedVideoId, selectedUpgradeId]);

  const highlightedRoute = getAugmentedRoute(highlightedRouteName);
  const highlightedUpgrade = getUpgradeVideo(highlightedUpgradeId);
  const selectedRoute = getAugmentedRoute(selectedRouteName);
  const selectedVideo = getAugmentedRouteVideo(selectedVideoId);
  const selectedUpgrade = getUpgradeVideo(selectedUpgradeId);

  const selectRouteName = useCallback(
    (routeName) => dispatchSelected({ type: "select-route", routeName }),
    [],
  );
  const selectVideoId = useCallback(
    (videoId) => dispatchSelected({ type: "select-video", videoId }),
    [],
  );
  const selectRouteNameAndVideoId = useCallback(
    (routeName, videoId) =>
      dispatchSelected({ type: "select-route-video", routeName, videoId }),
    [],
  );
  const selectUpgradeId = useCallback(
    (upgradeId) => dispatchSelected({ type: "select-upgrade", upgradeId }),
    [],
  );

  // filters

  const [filters, dispatchFilters] = useReducer(
    filtersReducer,
    true,
    defaultFilters,
  );

  const isSegmentHidden = (segment) => {
    const videoCount = (segment.videoIds ?? []).length;
    const isTypeHidden = !filters.types[normalizeType(segment.type)];
    const isDirectionalityHidden = !filters.directions[segment.oneWay];
    const isElevationHidden =
      !filters.elevations[normalizeElevation(segment.elevation)];

    if (segment.filterImmune) {
      return false;
    }

    if (
      segment.undesignated &&
      filters.videos &&
      segment.videoIds?.length > 0
    ) {
      return isTypeHidden || isDirectionalityHidden || isElevationHidden;
    }

    if (
      segment.undesignated &&
      !segment.videoIds?.includes(selectedVideo?.id)
    ) {
      return true;
    }

    if (filters.videos === "incomplete" && segment.oneWay && videoCount > 0) {
      return true;
    }

    if (filters.videos === "incomplete" && !segment.oneWay && videoCount > 1) {
      return true;
    }

    if (filters.videos !== undefined && filters.videos === (videoCount === 0)) {
      return true;
    }

    return isTypeHidden || isDirectionalityHidden || isElevationHidden;
  };

  useIncompleteVideoView(dispatchFilters);

  return {
    highlightedRoute,
    highlightRoute: setHighlightedRouteName,
    highlightedUpgrade,
    highlightUpgrade: setHighlightedUpgradeId,
    selectedRoute,
    selectRoute: selectRouteName,
    selectedVideo,
    selectVideo: selectVideoId,
    selectRouteAndVideo: selectRouteNameAndVideoId,
    selectedUpgrade,
    selectUpgrade: selectUpgradeId,
    isSegmentHidden,
    filters,
    dispatchFilters,
  };
}
