import React from "react";
import Button from "./Button";

const list = [
  "All",
  "Music",
  "Telugu Cinema",
  "Live",
  "Sports",
  "News",
  "Gaming",
  "Study",
  "Valentine",
  "Cooking",
  "Explore",
];

const ButtonList = () => {
  return (
    <div className="flex overflow-x-auto whitespace-nowrap space-x-2 p-2 scrollbar-hide">
      {list.map((item, index) => (
        <Button key={index} name={item} />
      ))}
    </div>
  );
};

export default ButtonList;
