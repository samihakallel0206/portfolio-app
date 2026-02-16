import Image from "next/image";
import Link from "next/link";
import React from "react";
import MyPic from "../images/photo.webp";
const Hero = () => {
  return (
    <div>
     
        <div className="flex justify-center items-center gap-14 my-10 ">
          <h1 className="text-xl font-bold">Fatima GOMYCODE</h1>
          <Link href="https://www.canva.com/design/DAGmH0Kt9ko/EopKdeyanDztcNmtpcCQJA/edit?utm_content=DAGmH0Kt9ko&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton">
            {" "}
            <button className="btn btn-outline"> CV</button>
          </Link>
        </div>
        <div className="flex justify-center items-center flex-col gap-5">
          <h2>Web Designer UI/UX</h2>
          <p>Hello welcome to my portfolio!</p>

          <Image
            src={MyPic}
            alt="Ma photo"
            width={400}
            height={400}
            className="rounded-full"
          />
        </div>
      
    </div>
  );
};

export default Hero;
