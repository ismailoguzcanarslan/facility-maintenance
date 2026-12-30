// Day 3 - Generics and async/await (worked example)
// Run: npx tsx day03/example.ts
export {};

interface WorkOrder {
  readonly id: string;
  title: string;
  priority: "Low" | "Normal" | "High" | "Urgent";
  estimatedCost?: number;
}

interface Facility {
  readonly id: string;
  name: string;
  city: string;
}

// ---------------------------------------------------------------
// 1) Generic function: <T> is a type parameter (C#: T First<T>(List<T> items))
// ---------------------------------------------------------------
function firstOrUndefined<T>(items: T[]): T | undefined {
  return items[0];
}

// ---------------------------------------------------------------
// 2) Constraint: T must have an id (C#: where T : IHasId)
// ---------------------------------------------------------------
function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

// ---------------------------------------------------------------
// 3) Generic type: one result shape for every entity (C#: Result<T>)
// ---------------------------------------------------------------
type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };

// ---------------------------------------------------------------
// 4) async/await: Promise<T> is C#'s Task<T>
// ---------------------------------------------------------------
const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

// Fake "Dataverse" calls: wait a bit, then return data
async function fetchWorkOrders(): Promise<WorkOrder[]> {
  await delay(300);
  return [
    { id: "WO-001", title: "Replace pump seal", priority: "Urgent", estimatedCost: 450 },
    { id: "WO-002", title: "Annual HVAC service", priority: "Normal", estimatedCost: 1200 },
  ];
}

async function fetchFacilities(): Promise<Facility[]> {
  await delay(200);
  return [
    { id: "F-001", name: "Istanbul HQ", city: "Istanbul" },
    { id: "F-002", name: "Ankara Warehouse", city: "Ankara" },
  ];
}

// Generic wrapper: turns any failing call into an ApiResult instead of throwing
async function safeCall<T>(call: () => Promise<T>): Promise<ApiResult<T>> {
  try {
    const data = await call();
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

async function failingCall(): Promise<WorkOrder[]> {
  await delay(100);
  throw new Error("401 Unauthorized");
}

// ---------------------------------------------------------------
// main: top-level await works because the file is an ES module
// ---------------------------------------------------------------
console.time("parallel");
// Promise.all = Task.WhenAll: both calls run at the same time (~300 ms, not 500)
const [workOrders, facilities] = await Promise.all([fetchWorkOrders(), fetchFacilities()]);
console.timeEnd("parallel");

console.log(firstOrUndefined(workOrders)?.title); // T inferred as WorkOrder
console.log(findById(facilities, "F-002")?.name); // T inferred as Facility
console.log(firstOrUndefined<number>([])); // explicit T, empty list -> undefined

const result = await safeCall(failingCall);
if (result.ok) {
  console.log("rows:", result.data.length); // here TS knows result.data exists
} else {
  console.log("failed:", result.error); // here TS knows result.error exists
}
