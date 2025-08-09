"use client"

import type React from "react"

interface PageWrapperProps {
  children: React.ReactNode
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return <div>{children}</div>
}

export default PageWrapper
