import React, { useEffect, useState } from 'react'
import { toggleMenu} from '../utils/appSlice';   // fixed path
import { useDispatch } from 'react-redux';
import { YOUTUBE_SEARCH_API } from '../utils/constants';

const Header = () => {
  const [searchquery,setsearchquery]=useState("");
  const [suggestions,setsuggestions]=useState([]);
  useEffect(()=>{
 
   const timer= setTimeout(()=> getsearchsuggestions(),200);
   return()=>{
    clearTimeout(timer);
   };
  },[searchquery]);

  const getsearchsuggestions=async()=>{
      console.log("API CALL-"+searchquery);
    const data=await fetch(YOUTUBE_SEARCH_API+searchquery);
    const json =await data.json();
    // console.log(json);
    setsuggestions(json[1]);
  };

  const dispatch = useDispatch();

  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  };

  return (
    <div className='grid grid-flow-col p-5 m-2 shadow-lg'>
      <div className='flex col-span-1 my-2'> 
        <img 
          onClick={toggleMenuHandler}
          className="h-10 cursor-pointer" 
          alt="menu"
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAYFBMVEX///8AAADPz89LS0uWlpb39/eCgoKQkJCxsbH29vZiYmI4ODh0dHTX19empqbFxcXr6+sQEBDh4eEbGxu7u7s0NDR6enpXV1egoKDJyclvb28ODg6IiIhcXFwfHx8ZGRnwNjATAAACZUlEQVR4nO3dCW7CMBCFYRdIw75vbSm9/y2rqKgUVRo72NJoxv93gveUkGBj7BAAAAAAAAAAAAAAAAAAoAKrdjq0Y9qu+tVbH1/sOa7TC7baYZ/UJvZrZtpJnzZrkgputHNm2KRUPGinzHKIF3zVzpjpNVZwq50w2zbScKodMNtULjjRzlfARGw41o5XwFhsONeOV8BcbGj3ZX83Extqpyui8oY77XQFXMWGJ+14BZzEhlbHTX/JY6iBdrwCFmJDD48auWBYaufLtow0NP803cUKhoV2xEyRT6H9+zR6j3bO2ikznFMKhrDSzvm05GnhxuYgap40l3izHlmbcpuNekx53y7kdmDHts/lAwAAAAAAAAAAxjRvy5Edy7e+P1zsh9q/JfU23PfoN7hqx33KdZBa0O5i9ugy9h+f2jkzfKYUfNdOmeU9XtD6Sm95lXfwsFhfXqofwkU7YLZLpKF2vgLkgnYXC93Jy4bsvgrv5JeivS9r/w3Fhh/a8QrYiA210xVR+TX0/zn0/yz1/z708KiRC1bwvdT+2CI6JeV+fFjBGL+CeRrLT5vEubYK5kuD/znvjvffLQAAAAAAAAAAgCHO94myt9fXoddeXxOj+7XFFkD/srtsKHHPPff7Jrrf+9L//qVf2hEzRfegtX2PdmL3qXa+AuSC/vfz9r8nu/999a3v5t2Rn6ba6YqovKH/c2ZsDpseyWcFWV/l3ZFXettfqh/9I7D7c9cqODvP/H+7EhazW5tke5RwhmVoLI+Bk84h9X+WbLA7hko9DzhUcKZzx/m53AAAAAAAAAAAAAAAAABg0zfn21Nf0tdOJAAAAABJRU5ErkJggg=="
        />
        <img  
          className="h-10" 
          alt="logo" 
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVsAAACRCAMAAABaFeu5AAAAwFBMVEX////NIB8AAADKAADMGBbNHBvWV1b239/LCAXknZwNDQ2srKzi4uLwx8fxzMx5eXnQMTDMEA47OzvuwMCWlpZubm7egoLprq7jl5eBgYFnZ2fnqKjLDQu1tbX67Ozhj4/abm7019fAwMD99vbceHfruLj56eny09PVUlHOJiXWXV3u7u7Ozs6hoaHV1dXSQ0KLi4tSUlLp6enPLy7YZmXSQ0Pdfn7WW1ojIyM4ODhHR0cvLy8YGBhaWlonJyfROjlcLpmwAAAONUlEQVR4nO2da3vaOBOGobIDtCHBpQuksBzCmTabtEDS7WH5///qtcHYeqSRbAPGFi/Ph16NbYx9I8uj0cyoULg4DYfd7mRSKg0Gg+n0rlqtuxp7anpq77T9/3art7tavZtOp4NBqTSZdLvd4TDre8hSw0lpcFcdu6Ravcaov1rM1pvl3GJxVHYV5zhrvtw8zxar/qjRa1XazXH1blCaXCL37qDerPRe+zfrORDodBzHsSzL9lQ8pbZndM/snr/TgV+j+HzTH/UqzfpgkjWWYzVo92u7FtdxPIgnJXgYdZe4j3vZr0yzBnSo7kbuDTjZ81TJtlzG/WrWmA5Qc55nroEcZrezRpVQ9SIzAOxWNrPGWeNKoOHCGLKebDYzxoSYMidrXAllMUO63aZRjXYnmxnR61ZY1qAOEutlDS5ahqI1AW7dVLQu3JybC0MD+9pALN/j4DfTLARe1jprfDpVze0RPLF61gA12hjcI7iy51kDVMvwZpvr19nMyhrOkbI3WSNUaWJ6s3Ub7iBriAr1OlmjOVpOI2uICuVgXuFY2SxriLQG5ncJbqdwlzVGUtAlePOAcZXk3m3+gyk8J/tO4R3ok3y3H/CIlNnyxq311oivBHDtTS/8XC8Fc9ou7m7mBcj9lO/2MxzwOV20Xb5LYM0En0zQl1hv/AcXKdh8vlPhn6hmifv/PoZctMADlsjVnITtDf/BtzTY+q3iPbB7FK85kv1JBY+2uWyd0e7c2Ck8iNf8BLu/HUUuWtD5mct23+Fiw/whXvM32P3hKHIJCZnLtsj8OV986L8I16zfe2KVLoatb+E+6F5WX2HnxyPZRWl8MWz9lxni+wsvGXvjpyPZRalShgs0l21nPyepswT+hX23x6GLFI4ADGa7NxQKf6n5DfUvulNrBfdpMFtr5p/9Uf3c4y5iRHxaPcP402C24cQOAPzDfzG+5/45El2kLGSb1pg3fbbFwM34R9nh/tZ0xSkIATmN6R0njGQbVu9AB7O9SYftPqjxbyD4Nfze77BDGrOdWl0BkIPZHXBsSUj9SHDfZ2G7DwHBNxbXqyqhp6OSlpDI9uD7PgvbIAviJ4+QGyCgBZEy2UJB/2CbxTaIAEH/dxj/DJuFUUUKGl8Q2+A9jP1q4Ge8pTenpvblsC23gi/4Rb6z0L+YNtlCoaWdPzeKLTeP/omH+Hu/FfyLYPemI/2kl1ls+8EX4NP/3d8KG1OezfHU197mGdieLm/VWoTf8J7AiA4yynU7/H57+53YfqD0TShltnaZsXmtyPT5QdY21XT7T0f3O9jP4TeAL9G3CKCjkGaAv74Eltu3T/Ro+OlzqD/hq/D7H247P3Gsn87WsLUVw4gOvzlgRrG12bxS2v49HTHVT2x32LpS3Y0KJtXWRvMz8JGiOLOz2wb+RcF1i6+5d+9+ULM99/wR4QHYAXHHzw9ka9dgV7AH41sC5zDBls25iOTuulyk1GGtLnzRpKGmy18t3O/Wz4ijNXj0H98Rkm20OGzfU1BOxRZcEGq2tphesyIMFpsRIXTDleqa+asFDk8SwF9KZqHuDWVry/Fbz1K3YDl05OdYkfjCuAxUILmdKgf/Iu+6RbeZ+LHD2Q6zYes4cmqN6DUqOhtVtm6Jhsv47gMoeRvAv8jNRihaLQE3IVvphs7CdsawE91JCAO2asQxviYkXMiFgrivr8I4mCMgxN6hXo5hGxEynhLbNZkQhs+Q7ehyzKfUdbMSd8TfAiPxb19fdGiFqYmEbCNM1pTYlgqkIAQvIsqeSpGFj4BZ8K/gXwyRYVijJIhgSMg2Iq45JbYKNXkzOSrInjDM8f0I3oMvcv8rc6HEO9ATso2YlzkvW76DioyxJ64cvxs60kcAEFpXODlJiHfpJGQbkVl2XraFcEjbiU4ulxsupkfCy+sBSQcHCSTvn55E2twZE7KNSD9Pke20NWqIk8phhyukP5cqr+7R+HJrSpcuZPDxTtxf0K8Gh6D7xvcFKAPKErLVTzukx7ZaY2XHYQ7aYoEVxrtdXI0Yc5wOY1AWTDYfBbbgmyEYiocE7hv4HbjRmRlsR759aiHDoCmWK/zm/dyIzaDlPoudghBcoXxPhU0R3nfBeALsst/hCY1g2w8PB0sr6P2xhQbhKQyQSymHYuCKii19xH/hZhgFh79nQrZyp3UOtmFcDTbQ4AsYuTUM+dpKeleIbBVGQDiShQbKhYKAxzG0hQ1jy83DFMIuFE/OMVQw3+8VgtnwTUVQAS8v59F95LeHRoVhbLEl7ke9Vp/fyk1FY4crXntZDBSk2YazOcCQ84bDjxIyN4wtfRq0brnoa/TxiPmVEluMo/HFDWPB6OWMLWAb+h5MY2tTp8GHu6ViK44eJLbQLuV2iP3qB8Xnwn7YNLYWyRYMVS6EAtmK86gSW7JT4Fy3YN6qYvJCA/cy2MLgVcl2FcmWmFLg7NV4bMO4sctgCydRshVjK2S2GBS6Fe/u/r9kC85CNVthxldmS3i+eW/3le0RbAsfJbb83ivbY9iKMR0YiH9l2+MWigDXYwy2kr8GAvGvbJWKwbbwQ2ALO69slYrDFhN4hUD8K1ul4rAV6nxgkNeVrVJx2Gozp69slYrFFq0w3HeJbG+ubK9sr2yD76YSvbNjm81c5JXtle3ls62/KupBigEKZGXs7NhmE7OUjG2LKeqYSrEfV7aJ2cYtK00uRZAd22xiRNNiSy24lR1bMrbdWLbUKzA7ttnEjafFllr+NDu22eQ7pMWWSpHIjm02OVCHs3U6nCQ7gcpR0bEF5+7J2WaUu3coW6fRC9WS7Fsqay07tpnl8x7GFmPtxPgE3OvryhZPE3OeV4yrIXN7sutvhZKBeWEbL67mtGxV8bcHx4MdXJsiXbYHxYMJMZG+dGxVcYwQI3pwHGPE8lrpsy1Sp0HHgDL+Vrh2eqEtHVt49lXxt2FfkZSt+Fydmy15Goy/VbIV7ASMQd9Lx/YxTrsNtyvYqjLcC6MDa1idiK3Awz8Nxo1zflBkuxTYrgqEdGyhxaneZZH5DhB9zrPVr12WmK2QAhbJFnNJ9qdBSpw/SZvv4LwWCOnYQq46VyEJbLOoPB0Mi+LZYin3o9kK7pJItpgDtR/J4Nqa3PgGr0dgS+cA69gqktOx5GC4mWYL5wC2+slIDdsldZuYXKeu+xHm7YJ7JUhEx/YZ/BTYysW6GnQ9by1byC4NXmYQi8Ol9EG+2p4tVt4HtvpEdA1bXLZ1t4eJT6WCbXVfDkwwEwKvHBphQaeADgPx0unFTrVs6WKu//EbuaBSqqCbgBbY6p2MGrYd2HXjvhItedV3VT5vqbalawve7GAWROg6X7fpv2LZK9E/Rs9gatliMdff2wDSW+gR+AgyTL72DpZj/nm2+oI1mrp2crnsjXxv6hz/8dqrhidMwgRZenYZdzSL7tFzoV2Kwx7SDaZnKza7358/a4JKhbJBv36+k8Wz1TvCdGwFx8iEckLpalMMS9InwqKm0tRXdyI6YuSUU+oKItgSySYoPs78Mepgga3eWaNjS9ZKEpSw7kf4jhOS/ylJ1WXpMix6tsJScrL4cqORxW1EtkudQ0HHlpr4E5WQLUtwesmrbzvkcRFsFfnUe+HSJYpjlGy1RVo1bMuCubW/5Ti1LhXi36uCBSFrJTZbe00eF8FWV9ZOKNsoLizn6wkSrYCtdtCrYctX8uVkxxnzjgqkYIzY6dMH+ZIDgughbyRbIk0qlFCAWMr68Vqt2lejn+nT1RYmu7dNPH8C3YoRlzgO0VzKVopluyPZ4igMJK7BRaQCPmn8YPqBmZatbKoPN04stgtGNfqWMPzWrJs0KROV1+jfIpot/ai7BplcNvtFPMYby6nZaiNrdGyFkZmr7tyK5wdbWGXZHyg3RXks4mtAlbokI5ZisaUrMpFra6D1+37bsNVstQautt54WXgIq94dx2RbdIqCpT8kZpfYjDRZK9FVREPhE08e4pUMF8l+pEuOf+Hh+ravsia2XD0jNtsia/F7d3WpYtXE9mqsCSPYgUPZK+4wWpq7rW7o1qCoMvjywEkqxRzoFhwx9+qlzYI2fr8vq/3lnv8KOFi3CgGr1jm1RX8ke9s3vmHLLwPeaXEfqAZGiL3mzlRdb39OrpZ4aaQoxewe1K9yeEuVueJIXBX8EN1+ePj88+efh6eINeO+Pr28PMVbREq76gsUw5ddvRZb95rjZmsW7qPr5GNZfZ+O3WGb10q7MqrpFiFwGKv1e5V2u9W4KTPiJbZTuRV9q2fXEas27Pgw1jl4nRHbcXHpeqXdUVan7H6Lo5vwJwPtMpfqcTRLkUVdM5GYkmGkFMPErBURl2+GEi0iej5FxDKaITLOLgfSx38YoXg+zAwUURjbBNHzkHlQpBGUd9n5tBI8UYslGKUYpd+zkvFvs7y+yTy1zIYbudBGpjK6x7Xz3GwNHz/k10jYaWQu3A49CZkjrU31KujWOcuLNmbCdZa57mx9zUzsFjrKhQ/zpVfzPLks933tXtWyNkI/d7I0IQz5U4PFTajPXjabxYmlzI+6DaZcPztXsliNDvbItcYLb3Yxz12v7TC2ildDLH+qtt68+duydmb1/LJty1sijhVHYzOsA5WGg3Gl8RZEKJQ7jmO5ss9F23ZJWo7jeNPn+7iGzWLUak7N5sprOBlM6+N2pdUY9RezdQ2iOLjAEK/KybYkmrWTHcpHxck/xmPnlUkpl+UTWsvn2aI/arQqzXH9bkDmU1ykhsPupFQaTO+q1fp43Gy3K5VWr9doNEaj/mq1WLzNZuvNprZczovuc1z2m71dnM+Xy9pm87ye3SwWq1W/P3ptNHq9VqXddgnWq3fTQanUHV5Oy7wc/Q9IkHZdEFmizwAAAABJRU5ErkJggg=="
        />
      </div>

      <div className='col-span-11 text-center'>
        <div>
        <input 
          className="w-1/2 border border-gray-400 p-1 rounded-l-full" 
          type="text"
          value={searchquery}
          onChange={(e)=>setsearchquery(e.target.value)}
        />
        <button 
          className='font-bold border border-gray-400 p-1 rounded-r-full bg-gray-200'
        >
          🔎
        </button>
      </div>
      <div className='absolute bg-white border border-gray-200 w-[37rem] mt-1 rounded-b-lg shadow-lg'>
       <ul>
  {suggestions && suggestions.map((s) => (
    <li key={s} className='py-2 px-3 shadow-sm hover:bg-gray-100'>{s}</li>
  ))}
</ul>
      </div>
      </div>

      <div className='col-span-1'>
        <img 
          className="h-10"
          alt="usericon" 
          src="data:image/png;base64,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"
        />
      </div>
    </div>
  )
}

export default Header;
