/*
  Warnings:

  - A unique constraint covering the columns `[flight_number,flight_date]` on the table `vouchers` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "vouchers_flight_number_flight_date_key" ON "vouchers"("flight_number", "flight_date");
