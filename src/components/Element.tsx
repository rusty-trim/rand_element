import { useEffect } from "react";
import elements from "../assets/elements.json";

interface ElementProps {
    hideAtomicNumber: boolean;
    hideAtomicMass: boolean;
    hideName: boolean;
}

export default function Element(props: ElementProps) {

    function getCategoryClass(cat: string) {
        if (cat.startsWith("unknown")) {
            return "element--category-unknown";
        } else {
            return `element--category-${cat.replaceAll(' ', '-').toLowerCase()}`;
        }
    }

    useEffect(() => {
        function handleKeyPress(ev: KeyboardEvent) {
            if (ev.code == "Space") {
                const idx = Math.floor(Math.random() * elements.length);
                const el = document.getElementById(`${idx}`);
                el?.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        }

        document.addEventListener("keypress", handleKeyPress);
        return () => document.removeEventListener("keypress", handleKeyPress);
    }, []);

    return (
        <div className="element__card">
            {elements.map((el) => (
                <div className="element" key={el.number} id={el.number.toString()}>
                    <div className="element__header">
                        {props.hideAtomicNumber ? null : <span className="element__atomic-number">{el.number}</span>}
                        {props.hideAtomicMass ? null : <span className="element__atomic-mass">{Math.round(el.atomic_mass * 1000) / 1000}</span>}
                    </div>
                    <div className="element__content">
                        <span className={`element__symbol ${getCategoryClass(el.category)}`}>{el.symbol}</span>
                    </div>
                    <div className="element__footer">
                        {props.hideName ? null : <span>{el.name}</span>}
                    </div>
                </div>
            ))}
        </div>
    );
}
