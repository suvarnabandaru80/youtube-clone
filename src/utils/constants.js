const GOOGLE_API_KEY = "AIzaSyDq1Mv9RQqKyaR-bo7JLJfrSwz8TWTvTos";

export const YOUTUBE_VIDEO_API = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=IN&key=${GOOGLE_API_KEY}`;

export const YOUTUBE_SEARCH_API = "https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=25&key=YOUR_API_KEY&q=";
;