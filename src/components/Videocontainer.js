import React, { useEffect, useState } from 'react';
import { YOUTUBE_VIDEO_API } from '../utils/constants';
import Videocard from './Videocard';
import { Link } from 'react-router-dom';

const Videocontainer = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    getVideos();
  }, []);

  const getVideos = async () => {
    const data = await fetch(YOUTUBE_VIDEO_API);
    const json = await data.json();
    setVideos(json.items);
  };

  return (
    <div className='flex flex-wrap'>
      {videos.map((video) => {
        const videoId = video.id.videoId || video.id;
        return (
          <Link key={videoId} to={`/watch?v=${videoId}`} className="m-2">
            <Videocard info={video} />
          </Link>
        );
      })}
    </div>
  );
};

export default Videocontainer;


