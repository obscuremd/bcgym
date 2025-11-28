import React from "react";

export default function Products() {
  return (
    <div className="w-full py-10 px-4">
      <h2 className="text-center text-2xl md:text-3xl font-bold text-primary-c mb-5">
        E-Shop
      </h2>
      <h3 className="text-center text-xl md:text-2xl font-semibold mb-4">
        Check Out Our Latest Fitness Gear
      </h3>
      <div className="flex w-full overflow-x-auto gap-6 py-4">
        {productData.map((item, idx) => (
          <ProductCard key={idx} {...item} />
        ))}
      </div>
    </div>
  );
}

function ProductCard({
  image,
  name,
  price,
}: {
  image: string;
  name: string;
  price: string;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl p-4 w-[260px] shrink-0 border border-muted hover:shadow-xl hover:scale-[1.03] transition-all ">
      <img
        src={image}
        alt={name}
        className="object-cover h-[200px] w-full rounded-2xl"
      />
      <h3 className="text-md font-semibold">{name}</h3>
      <p className="text-primary-c font-bold text-lg">{price}</p>
      <button className="bg-primary-c text-tertiary-c py-2 rounded-xl font-semibold hover:bg-primary-c/80 transition">
        Buy
      </button>
    </div>
  );
}

export const productData = [
  {
    image:
      "https://images.unsplash.com/photo-1652364653960-1c23c208ef43?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dHJlYWRtaWxsfGVufDB8fDB8fHww",
    name: "Commercial Treadmill 8HP",
    price: "₦8,300,000",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1663063217629-7c702d3ceb78?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U3RhaXIlMjBNYWNoaW5lfGVufDB8fDB8fHww",
    name: "Stair Machine",
    price: "₦3,500,000",
  },
  {
    image:
      "https://images.unsplash.com/photo-1637714409323-d5e6e9731252?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q3VydmUlMjBUcmVhZG1pbGx8ZW58MHx8MHx8fDA%3D",
    name: "Commercial Curve Treadmill",
    price: "₦3,200,000",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1663050619142-0c01c97883fc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fENoZXN0JTIwUHJlc3N8ZW58MHx8MHx8fDA%3D",
    name: "Commercial Chest Press",
    price: "₦1,900,000",
  },
  {
    image:
      "https://images.unsplash.com/photo-1754676953202-ee8b86f86d18?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fEFpciUyMEJpa2V8ZW58MHx8MHx8fDA%3D",
    name: "Air Bike",
    price: "₦1,800,000",
  },
  {
    image:
      "https://images.unsplash.com/photo-1434682772747-f16d3ea162c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TGVnJTIwUHJlc3N8ZW58MHx8MHx8fDA%3D",
    name: "Leg Press",
    price: "₦2,200,000",
  },
  {
    image:
      "https://images.unsplash.com/photo-1625594755684-a73285a64f66?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U3Bpbm5pbmclMjBCaWtlfGVufDB8fDB8fHww",
    name: "Spinning Bike",
    price: "₦490,000",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1726481790286-1ed9b94ff2d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RWxsaXB0aWNhbCUyMFRyYWluZXJ8ZW58MHx8MHx8fDA%3D",
    name: "Commercial Elliptical Trainer",
    price: "₦900,000",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519505907962-0a6cb0167c73?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Um93aW5nJTIwTWFjaGluZXxlbnwwfHwwfHx8MA%3D%3D",
    name: "Air Rowing Machine",
    price: "₦1,900,000",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1661439604043-c069303164dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QmFyYmVsbHxlbnwwfHwwfHx8MA%3D%3D",
    name: "Olympic Barbell",
    price: "₦550,000",
  },
  {
    image: "https://images.unsplash.com/photo-1632077804406-188472f1a810",
    name: "Kettlebell 1kg",
    price: "₦4,000",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1671028546491-f70b21a32cc2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RHVtYmJlbGx8ZW58MHx8MHx8fDA%3D",
    name: "Hexagon Dumbbell 1kg",
    price: "₦4,000",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1723921356647-2a3c6b6016c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8RHVtYmJlbGx8ZW58MHx8MHx8fDA%3D",
    name: "15 Hexagon Rack",
    price: "₦950,000",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1723921356647-2a3c6b6016c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8RHVtYmJlbGx8ZW58MHx8MHx8fDA%3D",
    name: "10 Dumbbell Triangle Rack",
    price: "₦450,000",
  },
  {
    image:
      "https://images.unsplash.com/photo-1526401485004-46910ecc8e51?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QmFyYmVsbHxlbnwwfHwwfHx8MA%3D%3D",
    name: "Olympic Weight Plate 1kg",
    price: "₦4,000",
  },
  {
    image:
      "https://images.unsplash.com/photo-1526401485004-46910ecc8e51?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QmFyYmVsbHxlbnwwfHwwfHx8MA%3D%3D",
    name: "Olympic Plate Rack",
    price: "₦850,000",
  },
  {
    image: "https://images.unsplash.com/photo-1583454110558-13e8af46e528",
    name: "Hack Squat",
    price: "₦2,500,000",
  },
  {
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
    name: "5 Station Gym",
    price: "₦7,000,000",
  },
  {
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07f",
    name: "3 Station Gym",
    price: "₦4,000,000",
  },
  {
    image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
    name: "4 Station Gym",
    price: "₦2,200,000",
  },
  {
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07f",
    name: "3 Station Gym (Budget)",
    price: "₦2,000,000",
  },
  {
    image: "https://images.unsplash.com/photo-1596133432761-2cd66eb5f84f",
    name: "1 Station Gym",
    price: "₦1,500,000",
  },
  {
    image:
      "https://plus.unsplash.com/premium_photo-1663099965751-842cb6951c83?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QWJkb21pbmFsJTIwQmVuY2h8ZW58MHx8MHx8fDA%3D",
    name: "Abdominal Bench",
    price: "₦180,000",
  },
  {
    image:
      "https://images.unsplash.com/photo-1652363722833-509b3aac287b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QmVuY2glMjBQcmVzc3xlbnwwfHwwfHx8MA%3D%3D",
    name: "Commercial Bench Press",
    price: "₦980,000",
  },
  {
    image:
      "https://images.unsplash.com/photo-1652363722833-509b3aac287b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QmVuY2glMjBQcmVzc3xlbnwwfHwwfHx8MA%3D%3D",
    name: "Olympic Weight Bench",
    price: "₦1,500,000",
  },
];
