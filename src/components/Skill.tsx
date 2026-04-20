import ArowIcon from "../assets/image/arow.png";
import JsIcon from "../assets/image/js.png";
import ReactIcon from "../assets/image/react.png";
import CssIcon from "../assets/image/css.png";
import HtmlIcon from "../assets/image/html.png";

import { useState } from "react";
const slides = [
    {
        title: "HTML",
        text: "I have strong knowledge of HTML. I can build clean, semantic, and well-structured web pages that are easy to maintain and optimize for performance.",
        image: HtmlIcon,
    },
    {
        title: "CSS",
        text: "I create modern and responsive designs using CSS and SCSS. I focus on animations, layouts, and pixel-perfect UI that works on all devices.",
        image: CssIcon,
    },
    {
        title: "REACT",
        text: "I build fast and reusable user interfaces with React. I work with components, hooks, and modern architecture to create scalable applications.",
        image: ReactIcon,
    },
    {
        title: "JavasCript",
        text: "I use JavaScript to build interactive and dynamic web applications. I understand DOM manipulation, events, and core programming logic.",
        image: JsIcon,
    },
];

export default function ProjectSlider() {
    const [index, setIndex] = useState(0);

    const next = () => {
        setIndex((prev) => (prev + 1) % slides.length);
    };

    const prev = () => {
        setIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="slider">
            <button className="arrow left" onClick={prev}>
                <img className="arow_img1" src={ArowIcon} alt="" />
            </button>

            <div className="viewport">
                <div
                    className="track"
                    style={{ transform: `translateX(-${index * 100}%)` }}
                >
                    {slides.map((slide, i) => (
                        <div className="slide" key={i}>
                            <div className="left">
                                <img src={slide.image} alt="" />
                            </div>

                            <div className="right">
                                <h2>{slide.title}</h2>
                                <p>{slide.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <button className="arrow right" onClick={next}>
                <img className="arow_img2" src={ArowIcon} alt="" />
            </button>
        </div>
    );
}