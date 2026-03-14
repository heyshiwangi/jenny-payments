"use client";

import { useState } from "react";
import { Ticker } from "@/components/Ticker";
import { NavBar, PageKey } from "@/components/NavBar";
import { Dashboard } from "@/components/Dashboard";
import { Coupons } from "@/components/Coupons";
import { Monitor } from "@/components/Monitor";
import { Blinkit } from "@/components/Blinkit";

export default function Home() {
  const [activePage, setActivePage] = useState<PageKey>("dashboard");
  const [fund, setFund] = useState(1847);

  return (
    <div>
      <Ticker />
      <NavBar
        activePage={activePage}
        onChange={setActivePage}
      />

      {activePage === "dashboard" && (
        <Dashboard
          fund={fund}
          onFundChange={setFund}
        />
      )}
      {activePage === "coupons" && <Coupons />}
      {activePage === "monitor" && <Monitor />}
      {activePage === "blinkit" && (
        <Blinkit
          onCheckout={({ saving }) =>
            setFund((prev) => prev + saving)
          }
        />
      )}
    </div>
  );
}

