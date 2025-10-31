import { nanoid } from "nanoid";

import { FaHandshakeAngle } from "react-icons/fa6";
import { TbReportSearch } from "react-icons/tb";
import { FaChartLine } from "react-icons/fa6";

import { FaMapLocationDot } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import { IoCall } from "react-icons/io5";
import { BiSolidTimer } from "react-icons/bi";

const whyUsItems = [
    {
        id: nanoid(),
        icon: <FaHandshakeAngle />,
        title: "trustworthy dealerships",
        description:
            "Trustworthy dealerships offer honest pricing, transparent service, verified vehicles, and prioritize customer satisfaction throughout the buying process.",
    },
    {
        id: nanoid(),
        icon: <TbReportSearch />,
        title: "free car history report",
        description:
            "Get a free car history report to check for accidents, mileage fraud, ownership records, and title status—drive with confidence.",
    },
    {
        id: nanoid(),
        icon: <FaChartLine />,
        title: "easy financing",
        description:
            "Enjoy easy financing options with low rates, flexible plans, and fast approval—making your car purchase smooth and stress-free.",
    },
];
export { whyUsItems };

const questions = [
    {
        id: nanoid(),
        questionText:
            "during the check-up on my car, what all do you look for ?",
        answerText:
            "We check tires, brakes, fluids, battery, lights, engine, filters, and overall safety and performance.",
    },
    {
        id: nanoid(),
        questionText:
            "how can I get a loan for a used automobile the quickest ?",
        answerText:
            "Apply online, choose instant approval lenders, and keep your documents ready. Dealerships also offer fast financing.",
    },
    {
        id: nanoid(),
        questionText: "have you sold cars less than $10,000 ?",
        answerText:
            "Yes, we’ve sold many cars under $10,000—great for budget buyers and first-time owners.",
    },
    {
        id: nanoid(),
        questionText: "how you figure my car's price ?",
        answerText:
            "We check your car’s make, model, year, mileage, condition, and market demand.",
    },
    {
        id: nanoid(),
        questionText: "does the inspection call for my presence ?",
        answerText:
            "No, your presence isn’t required—but you're welcome to be there if you prefer.",
    },
];
export { questions };

const helpItems = [
    {
        id: nanoid(),
        icon: <FaMapLocationDot />,
        title: "address",
        text: "640 Chestnut Ridge Road, Spring Valley, NY 10977",
    },
    {
        id: nanoid(),
        icon: <IoIosMail />,
        title: "email",
        text: "rentcar@gmail.com",
    },
    {
        id: nanoid(),
        icon: <IoCall />,
        title: "phone",
        text: "+(62) 800-567-8990",
    },
    {
        id: nanoid(),
        icon: <BiSolidTimer />,
        title: "Working Hours",
        text: "Mon - Fri : 9 AM - 11 PM",
    },
];
export { helpItems };
