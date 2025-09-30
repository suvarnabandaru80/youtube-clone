import { Link } from "react-router-dom";

const VideoCard = ({ info }) => {
  return (
    <Link to={`/watch?v=${info.id.videoId || info.id}`}>
      <div className="p-2 m-2 shadow-lg w-72">
        <img
          className="rounded-lg"
          src={info.snippet.thumbnails.medium.url}
          alt={info.snippet.title}
        />
        <h2 className="font-bold">{info.snippet.title}</h2>
        <p>{info.snippet.channelTitle}</p>
      </div>
    </Link>
  );
};

export default VideoCard;

