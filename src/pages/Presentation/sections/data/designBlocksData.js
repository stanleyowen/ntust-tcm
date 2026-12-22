// Images
import introImage from "assets/images/tcm-herb-drawers.jpg";
import febrileDiseaseImage from "assets/images/zhang-zhongjing.jpg";
import materiaMedicaImage from "assets/images/shennong.jpg";
import boneSewingNeedlesImg from "assets/images/external/bone-sewing-needles.jpg";
import moxibustionTreatmentImg from "assets/images/external/moxibustion-treatment.jpg";
import bambooBookImg from "assets/images/external/bamboo-book.jpg";
import yellowEmperorInnerCanonImg from "assets/images/external/yellow-emperor-inner-canon.jpg";
import nanChingShenImg from "assets/images/external/nan-ching-shen.png";
import lifeWheelImg from "assets/images/external/life-wheel.jpg";

export default [
  {
    title: "History of Traditional Chinese Medicine",
    description:
      "Explore the fascinating journey of Traditional Chinese Medicine, from its ancient origins to its profound influence on modern healthcare practices.",
    items: [
      {
        image: introImage,
        name: "Introduction to Traditional Chinese Medicine",
        route: "/pages/landing-pages/history",
      },
      {
        image: moxibustionTreatmentImg,
        name: "The Origin of Moxibustion",
        route: "/sections/history/moxibustion",
      },
      {
        image: boneSewingNeedlesImg,
        name: "History of Needle Material",
        route: "/sections/history/needles",
      },
    ],
  },
  {
    title: "Medical Books",
    description:
      "Delve into the wisdom of ancient medical texts that have shaped Traditional Chinese Medicine for centuries, offering insights into holistic healing and natural remedies.",
    items: [
      {
        image: bambooBookImg,
        name: "Introduction to Medical Books",
        route: "/sections/medical-books",
      },
      {
        image: yellowEmperorInnerCanonImg,
        name: "The Yellow Emperor's Inner Classic",
        route: "/sections/medical-books/the-yellow-emperors-inner-classic",
      },
      {
        image: nanChingShenImg,
        name: "The Classic of Nan-Ching",
        route: "/sections/medical-books/the-classic-of-nan-ching",
      },
      {
        image: febrileDiseaseImage,
        imagePosition: "50% 35%",
        name: "Treatise on Feverile Disease Caused by Cold",
        route: "/sections/medical-books/treatise-on-feberile-disease-caused-by-cold",
      },
      {
        image: materiaMedicaImage,
        imagePosition: "50% 30%",
        name: "Shennong's Materia Medica",
        route: "/sections/medical-books/shennongs-materia-medica",
      },
    ],
  },
  {
    title: "Classics of TCM",
    description:
      "Uncover the timeless classics of Traditional Chinese Medicine, revealing the secrets of life balance, energy flow, and the art of living in harmony with nature.",
    items: [
      {
        image: lifeWheelImg,
        name: "Life Nourishing in 12 Two-Hour Periods",
        route: "/sections/navigation/pagination",
      },
    ],
  },
];
