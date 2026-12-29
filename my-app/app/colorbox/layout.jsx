import React from 'react'

export default function ColorboxLayout({ children,left,right }) {
  return (
    <div>
      {children}
      {left}
      {right}
    </div>
  )
}
