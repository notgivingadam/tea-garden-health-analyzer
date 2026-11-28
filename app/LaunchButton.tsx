"use client";
import {useRouter} from "next/navigation";
import {useState} from "react";

export default function LaunchButton(){
  const router=useRouter();
  const[launching,setLaunching]=useState(false);
  function launch(){
    if(launching)return;
    setLaunching(true);
    window.setTimeout(()=>router.push("/analyzer"),2400);
  }
  return <>
    <button className="enter-button" onClick={launch} disabled={launching}>CLICK HERE</button>
    {launching&&<div className="launch-screen" role="status" aria-live="polite">
      <div className="launch-drone" aria-label="Drone taking off"/>
      <div className="launch-wash"/>
      <p>INITIALIZING FLIGHT</p>
      <span>Loading Tea Garden Intelligence…</span>
    </div>}
  </>
}
