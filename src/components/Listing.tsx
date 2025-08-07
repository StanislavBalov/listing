import type { List } from "./List";
import ProductItem from "./ProductItem";

type ListingProps = {
  list: List[];
};

const Listing = ({ list }: ListingProps) => {
  return (
    <div className="item-list">
      {list.map((item, index) => (
        <ProductItem key={index} item={item} />
      ))}
    </div>
  );
};

export default Listing;