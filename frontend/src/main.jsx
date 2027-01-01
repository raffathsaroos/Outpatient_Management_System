import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Card className="m-10 max-w-sm">
      <CardContent className="space-y-4 p-6">
        <h1 className="text-2xl font-bold">Hello, New Hospital</h1>
        <Input placeholder="Type here" />
        <Button className="w-full">Test button</Button>
      </CardContent>
    </Card>
  </StrictMode>,
);