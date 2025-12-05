import React from "react";
import { Button, Box, Flex, hubspot } from "@hubspot/ui-extensions";

const OpenTabCard = () => {
  const handleClick = async () => {
    try {
      // Calls the serverless function 'openTab'
      await hubspot.serverless("openTab", {});
    } catch (err) {
      console.error("Serverless call failed:", err);
    }
  };

  return (
    <Flex direction="column" align="start" gap="medium">
      <Box>
        <Button variant="primary" onClick={handleClick}>
          Open Respond.io in New Tab
        </Button>
      </Box>
    </Flex>
  );
};

hubspot.extend(() => <OpenTabCard />);
