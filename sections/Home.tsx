"use client";
import React, { useEffect } from "react";
import { ProjectSchema } from "@/app/api/vyne/schema";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import ChatBox from "./ChatBox";
import WebContainers from "./Webcontainers";
import Deploy from "./Deploy";
import AiInput from "./AiInput";
import MainExplorer from "./FileExplorer/MainExplorer";
import CodeEditorNew from "./CodeEditor/CodeEditorNew";

const Home = () => {
  const { object, submit, isLoading, stop, error } = useObject({
    api: "/api/vyne",
    schema: ProjectSchema,
  });

  // ⭐ Watch the state changes
  useEffect(() => {
    console.log("━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("isLoading:", isLoading);
    console.log("files count:", object?.files?.length || 0);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━");
  }, [isLoading, object?.files?.length]);

  console.log("Home - isLoading:", isLoading, "files:", object?.files?.length);

  return (
    <div className="h-dvh p-2">
      <PanelGroup direction="horizontal">
        <Panel>
          <ChatBox
            object={object}
            submit={submit}
            isLoading={isLoading}
            stop={stop}
          />
          {/* <AiInput /> */}
        </Panel>
        <PanelResizeHandle className="w-2 bg-blue-300" />
        <Panel>
          {/* ⭐ Pass isLoading prop */}
          <div className="p-4 space-y-4">
            {/* <Deploy /> */}
            <PanelGroup direction="horizontal">
              <Panel>
                <PanelGroup direction="horizontal">
                  <Panel>
                    <MainExplorer object={object} />
                  </Panel>
                  <PanelResizeHandle className="w-2 bg-blue-300" />
                  <Panel>
                    <CodeEditorNew />
                  </Panel>
                </PanelGroup>
              </Panel>
              <PanelResizeHandle className="w-2 bg-blue-300" />

              {/* <Panel>
                <WebContainers object={object} isLoading={isLoading} />
              </Panel> */}
            </PanelGroup>
          </div>
        </Panel>
      </PanelGroup>
    </div>
  );
};

export default Home;
