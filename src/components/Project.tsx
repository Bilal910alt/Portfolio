import ArowIcon from "../assets/image/arow.png";
import FingIcon from "../assets/image/fing.png";
import PorshIcon from "../assets/image/porsh.png";
import NikeIcon from "../assets/image/nike.png";
import VueIcon from "../assets/image/vue.png";

import { useState } from "react";
const slides = [
    {
        title: "Nike",
        text: "where performance meets innovation. Push your limits, break barriers, and redefine what’s possible.",
        image: NikeIcon,
        site:"https://bilal910alt.github.io/nike/",
        git:"https://github.com/Bilal910alt/nike",
    },
    {
        title: "FingShui",
        text: "Harmony in Space, Balance in Life Transform your environment and unlock the natural flow of energy.Your space shapes your mood, success, and well- being.",
        image: FingIcon,
        site:"https://bilal910alt.github.io/FingShui/",
        git:"https://github.com/Bilal910alt/FingShui",
    },
    {
        title: "Porsche",
        text: "a place where modern living becomes an art. Discover refined spaces designed for your lifestyle.",
        image: PorshIcon,
        site:"https://porsche991.netlify.app/",
        git:"https://github.com/Bilal910alt/porsh",
    },
    {
        title: "Vue Cinema",
        text: "where every frame tells a story.Dive into a world of blockbuster hits, timeless classics, and unforgettable emotions.",
        image: VueIcon,
        site:"https://bilal910alt.github.io/VueCinema/",
        git:"https://github.com/Bilal910alt/VueCinema",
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
                                <a href={slide.site} target="_blank" rel="noreferrer">
                                    <button className="btn">Visit Site</button>
                                </a>
                                <a href={slide.git} target="_blank" rel="noreferrer">
                                    <button className="btn">Visit GitHub</button>
                                </a>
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