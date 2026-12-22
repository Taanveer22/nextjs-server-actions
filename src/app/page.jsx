"use client";

import { Ellipsis, Envelope, Gear, Globe } from "@gravity-ui/icons";
import { Button } from "@heroui/react";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-semibold text-cnter my-6">
        Welcome from Hero Ui
      </h1>
      <Button onPress={() => console.log("btn pressed")}>Click me</Button>
      <div className="my-6 flex gap-6">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="tertiary">Tertiary</Button>
      </div>
      <div className="flex gap-6">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex gap-6 my-6">
        <Button>
          <Globe></Globe>
          Search
        </Button>
        <Button>
          <Envelope></Envelope>
          Email
        </Button>
      </div>
      <div className="flex gap-6">
        <Button isIconOnly aria-label="More options">
          <Ellipsis />
        </Button>
        <Button isIconOnly aria-label="Settings">
          <Gear />
        </Button>
      </div>
    </div>
  );
}
