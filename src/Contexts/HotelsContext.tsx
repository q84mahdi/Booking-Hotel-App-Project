import { createContext, useContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useFetch from "../Hooks/useFetch";
import axios from "axios";
import toast from "react-hot-toast";
import type { HotelType } from "../Types/HotelType";

// Types Definition
interface HotelsContextType {
  hotels: HotelType[];
  isLoading: boolean;
  currentHotel: HotelType;
  isLoadingCurrHotel: boolean;
  getSingleHotel: (id: number) => void;
}

// Data initialization
const HotelsContext = createContext<HotelsContextType>({} as HotelsContextType);

const Base_Url = "https://booking-hotel-app-api-eight.vercel.app/hotels";

// Provider Component
export function HotelsProvider({ children }: { children: React.ReactNode }) {
  const [searchParams] = useSearchParams();
  const [currentHotel, setCurrentHotel] = useState<HotelType>({} as HotelType);
  const [isLoadingCurrHotel, setIsLoadingCurrHotel] = useState(false);

  const destination = searchParams.get("destination") || "";
  const room = searchParams.get("option")
    ? JSON.parse(searchParams.get("option")!).room
    : 1;

  const { data: hotels, isLoading } = useFetch<HotelType>(
    Base_Url,
    `host_location_like=${destination || ""}&accommodates_gte=${room || 1}`
  );

  async function getSingleHotel(id: number) {
    try {
      setIsLoadingCurrHotel(true);
      const { data } = await axios.get<HotelType>(`${Base_Url}/${id}`);
      setCurrentHotel(data);
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsLoadingCurrHotel(false);
    }
  }

  return (
    <HotelsContext.Provider
      value={{
        hotels,
        isLoading,
        currentHotel,
        isLoadingCurrHotel,
        getSingleHotel,
      }}
    >
      {children}
    </HotelsContext.Provider>
  );
}

// Custom Hook
export const useHotels = () => {
  const context = useContext(HotelsContext);
  if (context === undefined)
    throw new Error("HotelsContext was used outside of HotelsProvider.");
  return context;
};
