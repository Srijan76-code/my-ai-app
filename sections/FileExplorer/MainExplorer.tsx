"use client";
import explorer from "@/data/folderData";
import { useState } from "react";
import Folder from "./Folder";



interface ExplorerItem {
  id: string;
  name: string;
  isFolder: boolean;
  items?: ExplorerItem[];
}

export default function MainExplorer() {
  const [explorerData, setExplorerData] = useState<ExplorerItem>(explorer);


  return (
    <div className="min-h-screen bg-gray-900 p-4">
      <Folder explorer={explorerData} />
    </div>
  );
}