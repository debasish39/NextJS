import React from 'react'
import Image from 'next/image';
import KRSN from '../../public/images/krsn.jpg'
export default function LearnUseImage() {
  return (
    <div>
      <Image src={KRSN} alt='Krsn'width={300} height={300}/>
    </div>
  )
}
