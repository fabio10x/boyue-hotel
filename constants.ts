import { HotelDetails } from './types';

export const HOTEL_DETAILS: HotelDetails = {
  name: "Boyue International Hotel",
  rating: 4.3,
  reviewCount: 6,
  type: "Wellness hotel",
  address: "XQVR+8H3, Bole Road, Cameroon St, Addis Ababa",
  phone: "096 576 6666",
  priceStart: 9966,
  description: "Experience luxury and tranquility in the bustling heart of Bole. Boyue International Hotel offers a perfect blend of Ethiopian hospitality and modern wellness amenities.",
  neighborhood: "Bole"
};

export const HOTEL_IMAGES = [
  "https://ak-d.tripcdn.com/images/1mc2712000m6s197u1ABE_R_600_400_R5.webp", // Exterior/Lobby
  "https://ak-d.tripcdn.com/images/1mc2m12000m6s163sC9DC_R_600_400_R5.webp", // Room
  "https://ak-d.tripcdn.com/images/1mc0112000m6s186m8F2B_R_600_400_R5.webp", // Dining
  "https://ak-d.tripcdn.com/images/1mc0p12000m6s1avb4DCB_R_600_400_R5.webp", // Lounge
  "https://ak-d.tripcdn.com/images/1mc5612000m6s12y77CA7_R_600_400_R5.webp", // Suite
  "https://ak-d.tripcdn.com/images/1mc1412000m6s1gm899ED_R_600_400_R5.webp", // Bathroom
  "https://ak-d.tripcdn.com/images/1mc2v12000m6s1g7o75BE_R_600_400_R5.webp", // Twin Bed
  "https://ak-d.tripcdn.com/images/1mc3n12000m6s19neD25A_R_600_400_R5.webp", // Hallway
  "https://ak-d.tripcdn.com/images/1mc7212000m6s1fij8A99_R_600_400_R5.webp", // Detail
  "https://ak-d.tripcdn.com/images/1mc2e12000m6s181n444D_R_600_400_R5.webp", // Meeting Room
  "https://ak-d.tripcdn.com/images/1mc0312000m6s1m8e8094_R_600_400_R5.webp", // Buffet
  "https://ak-d.tripcdn.com/images/1mc4j12000m6s1ka5E5BE_R_600_400_R5.webp", // Exterior Night
];

export const AMENITIES = [
  "Free Wi-Fi",
  "Free Breakfast",
  "Wellness Spa",
  "Airport Shuttle",
  "Fitness Center",
  "Restaurant & Bar"
];

export const ROOM_TYPES = [
  {
    name: "Deluxe King Room",
    price: 9966,
    description: "Spacious room with city view, king bed, and modern bathroom.",
    capacity: "2 Adults",
    size: "35m²",
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/713781179.jpg?k=b9aff84b3bf8abbf0333bfbae317127a7dd9ef6b007bf1bcbbc00bf854eac799&o="
  },
  {
    name: "Luxury Suite",
    price: 11039,
    description: "Premium suite with separate living area and executive lounge access.",
    capacity: "2 Adults, 1 Child",
    size: "50m²",
    image: "https://ak-d.tripcdn.com/images/1mc2012000m6s1maq564E_W_1280_853_R5.webp?proc=watermark/image_trip1,l_ne,x_16,y_16,w_67,h_16;digimark/t_image,logo_tripbinary;ignoredefaultwm,1A8F"
  }
];