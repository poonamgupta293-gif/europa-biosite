import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: "P001",
    name: "Nitrile Examination Gloves",
    description: "Powder-free disposable nitrile examination gloves.",
    manufacturer: "MedSupply",
    category: "Gloves",
    image: "/products/nitrile-gloves.jpg",
    specifications: {
      material: "Nitrile",
      colour: "Blue",
      sterile: false,
    },
    variants: [
      { id: "V001", sku: "GLV-S", size: "Small", packSize: 100 },
      { id: "V002", sku: "GLV-M", size: "Medium", packSize: 100 },
      { id: "V003", sku: "GLV-L", size: "Large", packSize: 100 },
    ],
  },
  {
    id: "P002",
    name: "Sterile Surgical Gloves",
    description: "Sterile latex surgical gloves for medical procedures.",
    manufacturer: "HealthPro",
    category: "Gloves",
    image: "/products/surgical-gloves.jpg",
    specifications: {
      material: "Latex",
      colour: "White",
      sterile: true,
    },
    variants: [
      { id: "V004", sku: "SGV-S", size: "Small", packSize: 50 },
      { id: "V005", sku: "SGV-M", size: "Medium", packSize: 50 },
    ],
  },
  {
    id: "P003",
    name: "Disposable Face Masks",
    description: "Three-layer disposable protective face masks.",
    manufacturer: "MedSupply",
    category: "Protective Equipment",
    image: "/products/face-masks.jpg",
    specifications: {
      material: "Non-woven fabric",
      colour: "Blue",
      sterile: false,
    },
    variants: [
      { id: "V006", sku: "MSK-50", size: "Standard", packSize: 50 },
      { id: "V007", sku: "MSK-100", size: "Standard", packSize: 100 },
    ],
  },

  {
    id: "P004",
    name: "Protective Safety Goggles",
    description:
      "Clear protective goggles for laboratory and clinical environments.",
    manufacturer: "LabGuard",
    category: "Eye Protection",
    image: "/products/safety-goggles.jpg",
    specifications: {
      material: "Polycarbonate",
      colour: "Clear",
      sterile: false,
    },
    variants: [{ id: "V008", sku: "GOG-STD", size: "Standard", packSize: 10 }],
  },
  {
    id: "P005",
    name: "Disposable Laboratory Coats",
    description: "Lightweight disposable coats for laboratory staff.",
    manufacturer: "SafeWear",
    category: "Protective Clothing",
    image: "/products/lab-coat.jpg",
    specifications: {
      material: "Polypropylene",
      colour: "White",
      sterile: false,
    },
    variants: [
      { id: "V009", sku: "COAT-M", size: "Medium", packSize: 10 },
      { id: "V010", sku: "COAT-L", size: "Large", packSize: 10 },
    ],
  },
  {
    id: "P006",
    name: "Disposable Protective Aprons",
    description: "Water-resistant disposable aprons for clinical use.",
    manufacturer: "SafeWear",
    category: "Protective Clothing",
    image: "/products/apron.jpg",
    specifications: {
      material: "Polyethylene",
      colour: "Blue",
      sterile: false,
    },
    variants: [
      { id: "V011", sku: "APR-BLU-100", size: "Standard", packSize: 100 },
    ],
  },
  {
    id: "P007",
    name: "Disposable Face Shields",
    description:
      "Transparent face shields offering additional facial protection.",
    manufacturer: "LabGuard",
    category: "Face Protection",
    image: "/products/face-shield.jpg",
    specifications: {
      material: "PET",
      colour: "Clear",
      sterile: false,
    },
    variants: [
      { id: "V012", sku: "FS-STD-10", size: "Standard", packSize: 10 },
    ],
  },
  {
    id: "P008",
    name: "Sterile Specimen Containers",
    description:
      "Leak-resistant containers for collecting laboratory specimens.",
    manufacturer: "MedSupply",
    category: "Laboratory Supplies",
    image: "/products/specimen-containers.jpg",
    specifications: {
      material: "Polypropylene",
      colour: "Transparent",
      sterile: true,
    },
    variants: [
      { id: "V013", sku: "SPC-30", size: "30ml", packSize: 50 },
      { id: "V014", sku: "SPC-60", size: "60ml", packSize: 50 },
    ],
  },
  {
    id: "P009",
    name: "Disposable Surgical Masks",
    description: "Three-layer disposable masks for clinical environments.",
    manufacturer: "HealthPro",
    category: "Face Protection",
    image: "/products/surgical-mask.jpg",
    specifications: {
      material: "Non-woven Fabric",
      colour: "Blue",
      sterile: false,
    },
    variants: [
      { id: "V015", sku: "SM-BLU-50", size: "Standard", packSize: 50 },
    ],
  },
  {
    id: "P010",
    name: "Laboratory Nitrile Gloves",
    description:
      "Durable nitrile gloves for laboratory handling and examination.",
    manufacturer: "LabGuard",
    category: "Hand Protection",
    image: "/products/lab-gloves.jpg",
    specifications: {
      material: "Nitrile",
      colour: "Blue",
      sterile: false,
    },
    variants: [
      { id: "V016", sku: "LGL-S", size: "Small", packSize: 100 },
      { id: "V017", sku: "LGL-M", size: "Medium", packSize: 100 },
    ],
  },
];
