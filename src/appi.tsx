import { Screen } from "@nativescript/core";
import React, { useEffect, useRef, useState } from "react";


const App = () => {
  const [count, setCount] = useState(0);
  const btnRef = useRef<any>(null);

  useEffect(() => {
    const onTap = () => setCount((c) => c + 1);
    btnRef.current?.addEventListener?.("tap", onTap);
    return () => btnRef.current?.removeEventListener?.("tap", onTap);
  }, []);

  return (
    <frame>
      <page style={{ padding: 30 }}>
        <actionbar title="Hello React 19" />
        <flexboxlayout
          style={{
            flexDirection: "column",
            padding: 12 * Screen.mainScreen.scale,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <label style={{ fontSize: 50, marginBottom: 25 }}>
            {`Count is ${count}`}
          </label>
          <button
            ref={btnRef}
            text="hello world!"
            style={{
              height: 50 * Screen.mainScreen.scale,
              width: 250 * Screen.mainScreen.scale,
              backgroundColor: "red",
              color: "white",
              borderRadius: 100 * Screen.mainScreen.scale,
            }}
          />
        </flexboxlayout>
      </page>
    </frame>
  );
};

export default App;
