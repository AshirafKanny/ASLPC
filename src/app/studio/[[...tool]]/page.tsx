"use client";

import { useEffect, useState, type ComponentType } from "react";

export default function StudioPage() {
  const [Studio, setStudio] = useState<ComponentType<{ config: unknown }> | null>(null);
  const [config, setConfig] = useState<unknown>(null);

  useEffect(() => {
    Promise.all([
      import("next-sanity/studio"),
      import("../../../../sanity.config"),
    ]).then(([studioModule, configModule]) => {
      setStudio(() => studioModule.NextStudio as ComponentType<{ config: unknown }>);
      setConfig(configModule.default);
    });
  }, []);

  if (!Studio || !config) {
    return <main className="min-h-screen bg-white p-6 text-sm text-ink">Loading ASLPC Studio…</main>;
  }

  return <Studio config={config} />;
}
