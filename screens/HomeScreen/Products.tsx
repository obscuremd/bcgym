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
      "https://instagram.flos3-2.fna.fbcdn.net/v/t51.82787-15/587513032_17844016164630634_3051582265414551500_n.webp?_nc_cat=106&ig_cache_key=Mzc4MTczNTcwMDM4NzkwMTUxNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=k49KbyC45D0Q7kNvwGxG3Vo&_nc_oc=AdkBw4VGTuDx_MlD1L5izveO9PI8e6bBo94DVZ-j1Y6YYEhT6QAk8wfgf5eHvYfOyH0&_nc_ad=z-m&_nc_cid=1361&_nc_zt=23&_nc_ht=instagram.flos3-2.fna&_nc_gid=8qQ_svhviMLrhP9ZZdCGSQ&oh=00_Afmik6TD_fXky_4ZbK8NwePYuwaBjfw9pemr_p8jrRcajw&oe=69583ADF",
    name: "Commercial Treadmill 8HP",
    price: "₦8,300,000",
  },
  {
    image:
      "https://instagram.flos3-2.fna.fbcdn.net/v/t51.82787-15/586647134_17843070909630634_2329356100377712795_n.webp?_nc_cat=106&ig_cache_key=Mzc3ODEyMDUzMjk5MDkzNTg1MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=JBToE7aUkIcQ7kNvwFOcpOw&_nc_oc=Adk6aRmDnwNVODalwOI1fjVaYq966C0Y93-JpftZ8e5Wc1L8GxjEhYg9iUM6atB2VMs&_nc_ad=z-m&_nc_cid=1361&_nc_zt=23&_nc_ht=instagram.flos3-2.fna&_nc_gid=yTdftRBPiKe_6NsNzSW5Rw&oh=00_AfmQtUsob5TRnHI-xn5WQfQMtkR7L5ftgW4aPFJizB2Jiw&oe=69581727",
    name: "Stair Machine",
    price: "₦3,500,000",
  },
  {
    image:
      "https://instagram.flos2-1.fna.fbcdn.net/v/t51.82787-15/587023830_17843217357630634_6197234408295161919_n.webp?_nc_cat=111&ig_cache_key=Mzc3ODc3ODYyMzMyMzQ1NjMwNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=PNlqLm5qGu8Q7kNvwHdbXwG&_nc_oc=AdnVQlo6jiHn5mo8BfDudfeMLFU1nwdMGZeMBbOAVz2LtDBvsvYUi07mhhMYkO7y6UE&_nc_ad=z-m&_nc_cid=1361&_nc_zt=23&_nc_ht=instagram.flos2-1.fna&_nc_gid=yTdftRBPiKe_6NsNzSW5Rw&oh=00_AfkfoScMT3IUHCn29_EofmJqUd8ezkqpxWaJpw4-8KeJYw&oe=6958416A",
    name: "Commercial Curve Treadmill",
    price: "₦3,200,000",
  },
  {
    image:
      "https://jumbosportsng.com/cdn/shop/files/2_10_2f812471-c777-46cd-8f69-567b415a6429_1024x1024.jpg?v=1724848352",
    name: "Commercial Chest Press",
    price: "₦1,900,000",
  },
  {
    image:
      "https://www.assaultfitness.com/cdn/shop/products/AB_Right-Side_main.png?v=1758835520",
    name: "Air Bike",
    price: "₦1,800,000",
  },
  {
    image:
      "https://www.strengthshop.co.uk/cdn/shop/products/leg-press-loaded.jpg?v=1642588690",
    name: "Leg Press",
    price: "₦2,200,000",
  },
  {
    image:
      "https://fitnessstation.com.ng/wp-content/uploads/2023/01/WhatsApp-Product-2023-01-30-at-3.15.38-PM.jpeg",
    name: "Spinning Bike",
    price: "₦490,000",
  },
  {
    image:
      "https://nassausportsng.com/cdn/shop/products/wholesale-commercial-elliptical-bike-eliptical-trainer-elliptical_1024x1024.jpg?v=1586481141",
    name: "Commercial Elliptical Trainer",
    price: "₦900,000",
  },
  {
    image:
      "https://fitnessstation.com.ng/wp-content/uploads/2025/11/74f868af-a723-4b3e-a659-a07eeddfa9e6.jpg",
    name: "Air Rowing Machine",
    price: "₦1,900,000",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvZuzVszmLb6hU4t9yjjgNtjNPRuXYce31VA&s",
    name: "Olympic Barbell",
    price: "₦550,000",
  },
  {
    image:
      "https://dilego-service.de/afterbuy/afterbuy2018/artikel/bilder/20153/zff38040_01_1200px.jpg",
    name: "Kettlebell 1kg",
    price: "₦4,000",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoD7SQVBATpZOJLp8br4OvUtSv_dS2RuaExA&s",
    name: "Hexagon Dumbbell 1kg",
    price: "₦4,000",
  },
  {
    image: "https://www.ocelco.com/store/pc/catalog/Image10-7140_detail.jpg",
    name: "15 Hexagon Rack",
    price: "₦950,000",
  },
  {
    image:
      "https://i5.walmartimages.com/seo/HolaHatha-Hexagonal-Dumbbell-with-Rack-Black-5-8-10-12-15-lb_dd7a5467-d01b-4b19-aa38-1f5de2db556e.54c38e813d7d896f6210c073003b69da.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
    name: "10 Dumbbell Triangle Rack",
    price: "₦450,000",
  },
  {
    image:
      "https://www.strengthshop.co.uk/cdn/shop/products/new-style-steel-fractions-1kg-single_1_2_ec14bcd2-b65b-4adf-a1b5-2c8080aa4a94_700x700.jpg?v=1671550629",
    name: "Olympic Weight Plate 1kg",
    price: "₦4,000",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbR-Ax0RSrL0pUAykIUo_Fr2dDtS8G49i7Fw&s",
    name: "Olympic Plate Rack",
    price: "₦850,000",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScu1914o3syOuFctzBBYGai41nKmGgjdTYpQ&s",
    name: "Hack Squat",
    price: "₦2,500,000",
  },
  {
    image:
      "https://fitnessstation.com.ng/wp-content/uploads/2020/08/5-Station-Commercial-Multi-Gym.jpg",
    name: "5 Station Gym",
    price: "₦7,000,000",
  },
  {
    image:
      "https://fitnessstation.com.ng/wp-content/uploads/2023/09/3-station-multigym.jpeg",
    name: "3 Station Gym",
    price: "₦4,000,000",
  },
  {
    image:
      "https://image.made-in-china.com/2f0j00jhdcWAaREqbY/Multi-Function-4-Station-Multi-Jungle-Commercial-Gym-Equipment-Fitness-Equipment.webp",
    name: "4 Station Gym",
    price: "₦2,200,000",
  },
  {
    image:
      "https://fitnessstation.com.ng/wp-content/uploads/2023/09/3-station-multigym.jpeg",

    name: "3 Station Gym (Budget)",
    price: "₦2,000,000",
  },
  {
    image:
      "https://www-konga-com-res.cloudinary.com/f_auto,fl_lossy,dpr_auto,q_auto/media/catalog/product/O/n/One-Station-Multi-Gym-7834488_1.jpg",
    name: "1 Station Gym",
    price: "₦1,500,000",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSFvIm7Mn3qmFhdRRtCHSpmXLCf-sKDicrtQ&s",
    name: "Abdominal Bench",
    price: "₦180,000",
  },
  {
    image: "https://m.media-amazon.com/images/I/41C8ytSd6jL._AC_SL1026_.jpg",
    name: "Commercial Bench Press",
    price: "₦980,000",
  },
  {
    image:
      "https://www.bodyfitng.com/wp-content/uploads/2025/04/Commercial_Olympics_weight_bench.png",
    name: "Olympic Weight Bench",
    price: "₦1,500,000",
  },
];
