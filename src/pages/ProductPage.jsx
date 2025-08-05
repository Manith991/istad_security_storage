/**Use our api */
import { NavbarComponent } from "../components/HeaderFooter/NavbarComponent";
import { CardComponent } from "../components/ProductComponents/CardComponent";
import DatabTableComponent from "../components/ProductComponents/DataTableComponent";
import { useGetProductsQuery } from "../redux/feature/car/car";


export default function ProductPage() {
  const { data, isLoading, error } = useGetProductsQuery({
    page: 1,
    limit: 100,
  });

  if (isLoading) {
    return (
      <div>
        <NavbarComponent />
        <h1 className="text-center text-5xl pt-5">Our Products</h1>
        <p className="text-center text-xl pt-10">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <NavbarComponent />
        <h1 className="text-center text-5xl pt-5">Our Products</h1>
        <p className="text-center text-xl pt-10 text-red-600">
          Error loading products: {error.message || error.toString()}
        </p>
      </div>
    );
  }

  return (
    <div>
      <NavbarComponent />
      <h1 className="text-center text-5xl pt-5">Our Products</h1>
      <div className="grid container lg:grid-cols-4 p-8 gap-4">
        {data?.map((pro) => (
          <a key={pro.id} href={`detail/${pro.id}`} className="block">
            <CardComponent
              image={pro?.image}
              model={pro.model}
              description={pro.description}
            />
          </a>
        ))}
      </div>
      <DatabTableComponent products={data} />
    </div>
  );
}
