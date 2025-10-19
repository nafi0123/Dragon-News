import React from "react";
import SocialLogIn from "../SocialLogIn/SocialLogIn";
import FindUs from "../FindUs/FindUs";
import Qzone from "../Qzone/Qzone";

const RightAside = () => {
  return (
    <div className="space-y-8">
      <SocialLogIn></SocialLogIn>
      <FindUs></FindUs>
      <Qzone></Qzone>
      

    </div>
  );
};

export default RightAside;
