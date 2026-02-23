import axios from "axios";
import React, { useEffect, useState } from "react";
import { Api_key } from "../../admin/constants/ApiKey";
import useCarosal from "../utilities/BannerCarosal";

const Home = () => {
  const [bannerImages, setBannerImages] = useState([]);
  useEffect(() => {
    axios
      .get("https://ohwdqklamwslzrhgkvup.supabase.co/rest/v1/banners", {
        headers: {
          apikey: Api_key,
          Authorization: `Bearer ${Api_key}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setBannerImages(res.data);
        console.log(res.data);
      });
  }, []);
  let currentImage = useCarosal(bannerImages);
  return (
    <div className="pt-[81px]">
      <div className="w-full h-[calc(100vh-81px)]">
        {bannerImages.length > 0 && (
          <img
            src={bannerImages[currentImage]?.image_url}
            alt=""
            className="w-full h-full object-cover"
          />
        )}
        <div className="text-center my-16 flex flex-col gap-4 h-[calc(100vh-81px)]">
          <div className="flex flex-col gap-4">
            <div className="text-2xl font-bold">SILK COLLECTION</div>
            <div className="text-gray-400 w-1/2 mx-auto ">
              Explore the best trends for girls and women at SaleHub! Clothes,
              shoes and cool accessories for a new season are available now at
              SaleHub online.
            </div>
          </div>
          <div className="flex px-18 py-10 gap-8">
            <div className="bg-green-300 w-[819px] h-[1000px]">
              <img src="" alt="" />
            </div>
            <div className="bg-amber-300 flex gap-8 flex-col">
              <div className="bg-gray-500 w-[430px] h-[484px]"></div>
              <div className="bg-blue-500 w-[430px] h-[484px]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
