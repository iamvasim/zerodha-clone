import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero";
import e from "express";

describe("Hero Component",()=>{
    test('render hero image',()=>{
        render(<Hero/>);
        const heroImage = screen.getByAltText("Hero Image");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute('src', 'media/images/homeHero.png');
    });
    test('render heading text',()=>{
        render(<Hero/>);
        const heading = screen.getByText("Invest in everything");
        expect(heading).toBeInTheDocument();
    });
    test('render signup button',()=>{
        render(<Hero/>);
        const button = screen.getByText("Signup Now");
        expect(button).toBeInTheDocument();
    });
})