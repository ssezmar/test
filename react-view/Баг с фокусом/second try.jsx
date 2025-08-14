import { useRef, useState, useEffect } from "react";
 
 
export default function App() {
   const [isVisible, setIsVisible] = useState(false);
   const inputRef = useRef();
 
  const toggleInput = () => {
    setIsVisible(true);
  }
 
 useEffect(() => {
      if(isVisible){
      inputRef.current.focus();
   }
 }, [isVisible])
return (
    <div>
      <button onClick={toggleInput}>Show and focus input</button>
      { isVisible && <input ref={inputRef} type="text" /> }
    </div>
  )
}