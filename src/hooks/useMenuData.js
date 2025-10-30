import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

const fetchRestaurant = async () => {
  const res = await api.get("/api/restaurant/6");
  const record = res.data?.record;
  return {
    menus: record?.menus || [],
    categories: record?.menu_categories || [],
    subcategories: record?.menu_sub_categories || [],
    flavours: record?.flavours || [], // ✅ include flavours from backend
    raw: record,
  };
};

export const useMenuData = () =>
  useQuery({
    queryKey: ["restaurant", 6],
    queryFn: fetchRestaurant,
    staleTime: 1000 * 60 * 2,
    cacheTime: 1000 * 60 * 10,
  });
