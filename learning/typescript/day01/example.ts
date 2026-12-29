// Day 1 - TypeScript basics: primitive types, const/let, union types, function signatures.

// `export {}` makes this file a module, so its names do not clash with other files.
export {};

// 1) Primitive types. TypeScript infers the type from the value, so the annotation is optional here.
const facilityName: string = "Istanbul Plant A";
const equipmentCount = 42; // inferred as number
let isActive: boolean = true;
isActive = false; // OK: let can be reassigned
//facilityName = "Other"; // Error: const cannot be reassigned

// 2) Union of string literals: only these exact values are allowed.
// Similar to a Dataverse choice column.
type Priority = "Low" | "Normal" | "High" | "Critical";

let priority: Priority = "High";
// priority = "Urgent"; // Error: '"Urgent"' is not assignable to type 'Priority'


// 3) Function signature: parameter types and return type.
function getResponseHours(priority: Priority): number {
  switch (priority) {
    case "Critical":
      return 4;
    case "High":
      return 24;
    case "Normal":
      return 72;
    case "Low":
      return 168;
  }
}

// 4) Arrow function with a default parameter value (extraHours is inferred as number).
const calculateDueDate = (createdOn: Date, priority: Priority, extraHours = 0): Date => {
  const hours = getResponseHours(priority) + extraHours;
  return new Date(createdOn.getTime() + hours * 60 * 60 * 1000);
};

const createdOn = new Date("2026-12-28T09:00:00Z");
console.log(facilityName, equipmentCount, isActive);
console.log(`Priority ${priority} -> ${getResponseHours(priority)} h`);
console.log("Due date:", calculateDueDate(createdOn, priority).toISOString());
console.log("Due date (+8h):", calculateDueDate(createdOn, "Critical", 8).toISOString());
