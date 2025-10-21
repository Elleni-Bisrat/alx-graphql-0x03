import React from "react";
import ErrorBoundary from "@/components/ErrorBoundary";
import Link from "next/link";
import { error } from "console";
const BugggyComponent = ()=>{
  throw new Error("somthing went wrong");
};

export default function Home(){
  return(
   <ErrorBoundary>
     <div>
      <h1>Hello!</h1>
      <Link href="./hhkj">get started</Link>
      <BugggyComponent/>
    </div>
   </ErrorBoundary>
  )
}