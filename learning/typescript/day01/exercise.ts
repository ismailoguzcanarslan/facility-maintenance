// Day 1 — Exercise. Fill in the TODOs, then run:
//   npx tsx day01/exercise.ts
//   npm run check

// TODO 1: Define a union type `WorkOrderStatus` with these values:
//   "New", "InProgress", "OnHold", "Completed", "Cancelled"
type WorkOrderStatus = "New" | "InProgress" | "OnHold" | "Completed" | "Cancelled";

// TODO 2: Write a function `isClosed` that takes a WorkOrderStatus
//   and returns true for "Completed" or "Cancelled", otherwise false.

function isClosed(workOrderStatus: WorkOrderStatus): boolean {
  return workOrderStatus === "Cancelled" || workOrderStatus === "Completed";   
}

// TODO 3: Write an arrow function `isOverdue` with parameters
//   dueDate: Date, status: WorkOrderStatus, today: Date
//   It returns true only if the work order is NOT closed and today is after dueDate.
const isOverdue = (dueDate: Date, status: WorkOrderStatus, today: Date): boolean => {
    if(isClosed(status))
        return false;

    const timeCal = today.getTime() > dueDate.getTime();
    return timeCal;
}

// TODO 4: Write a function `formatCost` that takes an amount (number)
//   and returns a string like "USD 1,250.00".
//   Hint: amount.toLocaleString("en-US", { minimumFractionDigits: 2 })
const formatCost = (amount: number): string => {  
  return "USD " + amount.toLocaleString("en-US", { minimumFractionDigits: 2 });
}

// TODO 5: Uncomment and run. Then uncomment the last line and read the compiler error.
const today = new Date("2026-12-28");
console.log(isOverdue(new Date("2026-12-20"), "InProgress", today)); // true
console.log(isOverdue(new Date("2026-12-20"), "Completed", today));  // false
console.log(formatCost(1250));                                       // USD 1,250.00
//console.log(isOverdue(new Date("2026-12-20"), "Done", today));       // should NOT compile
