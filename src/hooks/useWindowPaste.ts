import { useEffect } from 'react';

export function useWindowPaste(callback: (value: string) => void) {

    useEffect(() => {

        const onPaste = (event: ClipboardEvent) => {
            const value = event.clipboardData?.getData("Text");
            if (value) {
                callback(value);
            }
        };

        console.log("Adding window paste event listener - useEffect");

        window.addEventListener("paste", onPaste);
        return () => {
            console.log("Removing window paste event listener - useEffect cleanup");
            window.removeEventListener("paste", onPaste);
        }

    }, [callback]);

}