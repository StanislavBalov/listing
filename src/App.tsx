import Listing from "./components/Listing";
import type { List } from "./components/List.tsx";
import data from "./data/etsy.json";

export default function App() {
  const activeItem = data.filter((item) => item.state === "active");

  const list: List[] = [];

  activeItem.forEach((item) => {
    list.push({
      id: item.listing_id,
      url: item.url || "",
      img: item.MainImage?.url_570xN || "",
      title: item.title || "",
      currencyCode: item.currency_code || "",
      price: item.price || "",
      quantity: item.quantity || 0,
    });
  });

  return <Listing list={list} />;
}