import React from "react";
import ErrorBoundary from "@/components/ErrorBoundary";
import Link from "next/link";
import ErrorProneComponent from "@/components/ErrorProneComponent";


export default function Home(){
  return(
   <ErrorBoundary>
    er
     <div>
      <h1>Hello!</h1>
      <ErrorProneComponent/>
    </div>
   </ErrorBoundary>
  )
}