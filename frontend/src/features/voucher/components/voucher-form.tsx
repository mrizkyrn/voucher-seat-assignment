import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { useVoucher } from "../hooks/use-voucher";
import { AIRCRAFT_TYPES } from "../types/voucher.types";
import { voucherSchema, type VoucherFormData } from "../schemas/voucher.schema";

const initialFormState: VoucherFormData = {
  name: "",
  id: "",
  flightNumber: "",
  date: "",
  aircraft: AIRCRAFT_TYPES[0],
};

export function VoucherForm() {
  const { loading, seats, error, generateVoucher } = useVoucher();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VoucherFormData>({
    resolver: zodResolver(voucherSchema),
    defaultValues: initialFormState,
  });

  const onSubmit = (formData: VoucherFormData) => {
    void generateVoucher(formData);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Voucher Seat Assignment</CardTitle>

        <CardDescription>
          Generate three random voucher seats for a flight.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          className="space-y-6"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div className="space-y-2">
            <Label htmlFor="name">Crew Name</Label>

            <Input
              id="name"
              placeholder="John Doe"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
            {errors.name ? (
              <p className="text-xs text-start text-destructive">
                {errors.name.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="id">Crew ID</Label>

            <Input
              id="id"
              placeholder="98123"
              aria-invalid={Boolean(errors.id)}
              {...register("id")}
            />
            {errors.id ? (
              <p className="text-xs text-start text-destructive">
                {errors.id.message}
              </p>
            ) : null}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="flightNumber">Flight Number</Label>

              <Input
                id="flightNumber"
                placeholder="GA102"
                aria-invalid={Boolean(errors.flightNumber)}
                {...register("flightNumber")}
              />
              {errors.flightNumber ? (
                <p className="text-xs text-start text-destructive">
                  {errors.flightNumber.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Flight Date</Label>

              <Input
                id="date"
                type="date"
                aria-invalid={Boolean(errors.date)}
                {...register("date")}
              />
              {errors.date ? (
                <p className="text-xs text-start text-destructive">
                  {errors.date.message}
                </p>
              ) : null}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Aircraft Type</Label>

            <Controller
              control={control}
              name="aircraft"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    className="w-full"
                    aria-invalid={Boolean(errors.aircraft)}
                  >
                    <SelectValue placeholder="Select aircraft" />
                  </SelectTrigger>

                  <SelectContent>
                    {AIRCRAFT_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.aircraft ? (
              <p className="text-xs text-start text-destructive">
                {errors.aircraft.message}
              </p>
            ) : null}
          </div>

          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? "Generating..." : "Generate Vouchers"}
          </Button>

          {error ? (
            <Alert variant="destructive">
              <AlertTitle>Unable to generate vouchers</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

          <div className="space-y-3 border-t pt-6">
            <h3 className="font-medium">Generated Seats</h3>

            {seats.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-3">
                {seats.map((seat) => (
                  <div
                    key={seat}
                    className="rounded-md border bg-muted/30 px-4 py-3 text-center text-xs text-start font-medium"
                  >
                    {seat}
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-md border p-4 text-center text-xs text-start text-muted-foreground">
                No seats generated yet.
              </div>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
