import type { AircraftType } from "./voucher.types.js";

const AIRCRAFT_LAYOUT = {
  ATR: {
    rows: 18,
    seats: ["A", "C", "D", "F"],
  },

  "Airbus 320": {
    rows: 32,
    seats: ["A", "B", "C", "D", "E", "F"],
  },

  "Boeing 737 Max": {
    rows: 32,
    seats: ["A", "B", "C", "D", "E", "F"],
  },
} satisfies Record<
  AircraftType,
  {
    rows: number;
    seats: string[];
  }
>;

export function generateRandomSeats(
  aircraft: AircraftType,
): [string, string, string] {
  const layout = AIRCRAFT_LAYOUT[aircraft];

  const seats: string[] = [];

  for (let row = 1; row <= layout.rows; row++) {
    for (const seat of layout.seats) {
      seats.push(`${row}${seat}`);
    }
  }

  for (let i = seats.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [seats[i], seats[j]] = [seats[j], seats[i]];
  }

  return [seats[0], seats[1], seats[2]];
}
