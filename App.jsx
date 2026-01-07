 import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
 import { useRef, useEffect } from "react";

 export function getUrlParams(url = window.location.href) {
   let urlStr = url.split("?")[1];
   return new URLSearchParams(urlStr);
 }

 function App() {


  
  const meetingRef = useRef(null);

  function randomID(len = 5) {
    let result = "";
     const chars =
       "12345qwertyuiopasdfgh67890jklmnbvcxzMNBVCZXASDQWERTYHGFUIOLKJP";
     const maxPos = chars.length;

    for (let i = 0; i < len; i++) {
      result += chars.charAt(Math.floor(Math.random() * maxPos));
    }
    return result;
  }

  const roomID = getUrlParams().get("roomID") || randomID(5);

  useEffect(() => {     if (!meetingRef.current) return;

    const appID = Number(import.meta.env.VITE_APP_ID);
    const serverSecret = import.meta.env.VITE_SERVER_SECRET;

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
       serverSecret,
       roomID,
       randomID(5),
       randomID(5)
     );

    const zp = ZegoUIKitPrebuilt.create(kitToken);

   zp.joinRoom({
       container: meetingRef.current,
       sharedLinks: [
         {           name: "Personal link",
          url:             window.location.protocol +
             "//" +
             window.location.host +
             window.location.pathname +
             "?roomID=" +
             roomID,
         },
       ],
       scenario: {
         mode: ZegoUIKitPrebuilt.GroupCall,
       },
     });
   }, []);
   return (
     <div
       className="myCallContainer"
       ref={meetingRef}
       style={{ width: "100%", height: "90vh" }}
     />
   );
 }

 export default App;


