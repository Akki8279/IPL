import { useRef, useState, useEffect } from "react";

function InPageNavigation({ text, children }) {
    const [index, setIndex] = useState(0);
    const hrRef = useRef();

    function togglebtn(btn, i) {
        setIndex(i);
        if (hrRef.current) {
            hrRef.current.style.width = btn.offsetWidth + "px";
            hrRef.current.style.left = btn.offsetLeft + "px";
        }
    }

    useEffect(() => {
        // Position underline initially on first render
        const firstBtn = document.querySelector("button");
        if (firstBtn && hrRef.current) {
            hrRef.current.style.width = firstBtn.offsetWidth + "px";
            hrRef.current.style.left = firstBtn.offsetLeft + "px";
        }
    }, []);

    return (
        <>
            <div className="relative w-full flex">
                {text.map((data, i) => (
                    <button
                        key={i}
                        onClick={(e) => togglebtn(e.target, i)}
                        className={"bg-blue-500 px-4 py-2 text-xl w-full cursor-pointer font-bold "+(index==i?"text-white":"text-black")}
                    >
                        {data}
                    </button>
                ))}
                <hr
                    ref={hrRef}
                    className="absolute border bottom-0 transition-all duration-300 "
                />
            </div>
            <div className="mt-4">
                {children[index]}
            </div>
        </>
    );
}

export default InPageNavigation;
