import { buildAndDeploy } from "@/app/_components/BuildAndDeploy";
import { Button } from "@/components/ui/button";
import { useDeployStore } from "@/store/useDeployStore";
import { useWebContainerStore } from "@/store/useWebContainerStore";
import { useState } from "react";

const Deploy = () => {
  const { url, setUrl } = useDeployStore();
  const { webContainer } = useWebContainerStore();
  const [loading, setLoading] = useState(false);

async function handleDeploy() {
    if (!webContainer) {
        console.log("WebContainer not initialized");
        return 
    }
    setLoading(true);
    try {
      const result = await buildAndDeploy(webContainer);
       console.log("Deployment result:", result);
      if (result?.url) setUrl(result.url);
    } catch (err) {
      console.error("Deployment failed:", err);
     
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="border-b-2 pb-2 border-neutral-600">
      {url ? (
        <div className="text-sm text-green-400 mb-2">
          Deployed at:{" "}
          <a href={url} target="_blank" rel="noopener noreferrer" className="underline">
            {url}
          </a>
        </div>
      ) : (
        <Button onClick={handleDeploy} disabled={loading}>
          {loading ? "Deploying..." : "Deploy"}
        </Button>
      )}
    </div>
  );
};

export default Deploy;
