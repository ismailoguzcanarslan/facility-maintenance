// Day 2 - Exercise. Fill in the TODOs, then run:
//   npx tsx day02/exercise.ts
//   npm run check

// `export {}` makes this file a module, so its names do not clash with other files.
export {};

// TODO 1: Define an interface `Equipment` with:
//   id (string, read-only), name (string), facilityId (string),
//   serialNumber (string, optional), isCritical (boolean)
interface Equipment{
    readonly id: string;
    name: string;
    facilityId: string;
    serialNumber?: string;
    isCritical: boolean;
}

// TODO 2: Create a constant `equipmentList` of type Equipment[] with 3 items.
//   At least one item should have no serialNumber, and at least one should have isCritical: true.
const equipmentList: Equipment[] = [
    {
        id: "EQ-001",
        name: "Main Water Pump",
        facilityId: "F-001",
        serialNumber: "WP-2023-0142",
        isCritical: true
    },
    {
        id: "EQ-002",
        name: "Rooftop HVAC Unit",
        facilityId: "F-001",
        serialNumber: "HV-2021-0877",
        isCritical: false
    },
    {
        id: "EQ-003",
        name: "Backup Generator",
        facilityId: "F-002",
        isCritical: true
    },
    {
        id: "EQ-004",
        name: "Freight Elevator",
        facilityId: "F-002",
        isCritical: false
    }
];

// TODO 3: Write a function `getCriticalNames` that takes Equipment[]
//   and returns string[] with the names of critical equipment only. Use filter and map.
const getCriticalNames = (list: Equipment[]): string[] =>
  list.filter((e) => e.isCritical).map((e) => e.name);

// TODO 4: Write a function `describeEquipment` that takes one Equipment and returns a string:
//   "Main Pump (SN: P-100)"   when serialNumber exists
//   "Main Pump (SN: unknown)" when serialNumber is missing
//   Hint: the ?? operator.

const describeEquipment = (equipment: Equipment): string => {
    return `${equipment.name} (SN: ${equipment.serialNumber ?? "unknown"})`;
}


// TODO 5: Uncomment and run.
console.log(getCriticalNames(equipmentList));
equipmentList.forEach((eq) => console.log(describeEquipment(eq)));
