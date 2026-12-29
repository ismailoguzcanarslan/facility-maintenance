// Day 2 - TypeScript: object types, interfaces, optional properties, arrays.

// `export {}` makes this file a module, so its names do not clash with other files.
export {};

type Priority = "Low" | "Normal" | "High" | "Critical";

// 1) An interface describes the shape of an object: which properties it has and their types.
interface Facility {
  id: string;
  name: string;
  city: string;
}                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       

// 2) Optional property (?): the object may or may not have it. Its type becomes `number | undefined`.
//    `readonly`: the property cannot be changed after the object is created.
interface WorkOrder {
  readonly id: string;
  title: string;
  priority: Priority;
  dueDate: Date;
  estimatedCost?: number;
}

const plant: Facility = { id: "F-001", name: "Istanbul Plant A", city: "Istanbul" };

// 3) Arrays: `WorkOrder[]` means "an array of WorkOrder objects".
const workOrders: WorkOrder[] = [
  { id: "WO-001", title: "Replace pump seal", priority: "High", dueDate: new Date("2026-12-30"), estimatedCost: 450 },
  { id: "WO-002", title: "Inspect fire alarm", priority: "Normal", dueDate: new Date("2027-01-05") },
  { id: "WO-003", title: "Boiler pressure drop", priority: "Critical", dueDate: new Date("2026-12-29"), estimatedCost: 1200 },
];

//workOrders[0].id = "X"; // Error: Cannot assign to 'id' because it is a read-only property.

// 4) Array methods with typed callbacks. TypeScript knows `wo` is a WorkOrder.
const urgent = workOrders.filter((wo) => wo.priority === "High" || wo.priority === "Critical");
const titles = urgent.map((wo) => wo.title);

// 5) Handling an optional property: `?? 0` uses 0 when estimatedCost is undefined.
const totalCost = workOrders.reduce((sum, wo) => sum + (wo.estimatedCost ?? 0), 0);

console.log(`Facility: ${plant.name} (${plant.city})`);
console.log("Urgent work orders:", titles);
console.log("Total estimated cost:", totalCost);
