// Day 3 - Exercise: generics and async/await
// Run: npx tsx day03/exercise.ts    Check types: npm run check
export {};

interface Equipment {
  readonly id: string;
  name: string;
  facilityId: string;
  isCritical: boolean;
}

interface WorkOrder {
  readonly id: string;
  title: string;
  estimatedCost?: number;
}

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const workOrders: WorkOrder[] = [
  { id: "WO-001", title: "Replace pump seal", estimatedCost: 450 },
  { id: "WO-002", title: "Annual HVAC service", estimatedCost: 1200 },
  { id: "WO-003", title: "Inspect fire doors" },
];

// TODO 1: Write a generic function lastOrUndefined<T>
//   - takes an array of T, returns the last item or undefined if the array is empty
//   - hint: items[items.length - 1]
const lastOrUndefined = <T>(items: T[]): T | undefined => {
  return items[items.length - 1];
};

// TODO 2: Write a generic function sumBy<T>
//   - parameters: items: T[], getValue: (item: T) => number
//   - returns the sum of getValue(item) for every item
//   - hint: reduce, like in day02
const sumBy = <T>(items: T[], getValue: (item: T) => number): number => {
  return items.reduce((sum, item) => sum + getValue(item), 0);
};

// TODO 3: Write an async function fetchEquipment(): Promise<Equipment[]>
//   - wait 250 ms with delay(...)
//   - return 2-3 Equipment objects (your own fictional data)
const fetchEquipment = async (): Promise<Equipment[]> => {
  await delay(250);
  return [
    { id: "EQ-001", name: "Main Water Pump", facilityId: "F-001", isCritical: true },
    { id: "EQ-002", name: "Rooftop HVAC Unit", facilityId: "F-001", isCritical: false },
    { id: "EQ-003", name: "Backup Generator", facilityId: "F-002", isCritical: true },
  ];
};

// TODO 4: Write an async function fetchOpenWorkOrderCount(): Promise<number>
//   - wait 150 ms, then return 7
const fetchOpenWorkOrderCount = async (): Promise<number> => {
  await delay(150);
  return 7;
};

// TODO 5: Uncomment the lines below and make them work.
//   - In the Promise.all line, call both fetch functions at the same time.

console.log(lastOrUndefined(workOrders)?.title); // "Inspect fire doors"
console.log(sumBy(workOrders, (wo) => wo.estimatedCost ?? 0)); // 1650

console.time("parallel");
const [equipment, openCount] = await Promise.all([fetchEquipment(), fetchOpenWorkOrderCount()]);
console.timeEnd("parallel"); // ~250 ms, not 400
console.log(`${equipment.length} equipment, ${openCount} open work orders`);
