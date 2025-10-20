import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
  return (
    <div className='flex justify-between items-center gap-5 bg-base-300 p-3'>
      <h2 className='bg-secondary px-3 py-2 text-base-100'>Latest</h2>
      <Marquee>
        <p className='text-bold'> Match Highlights: Germany vs Spain — as it happened   ! </p>
        <p className='text-bold'> Match Highlights: Germany vs Spain — as it happened   ! </p>
        <p className='text-bold'> Match Highlights: Germany vs Spain — as it happened   ! </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;