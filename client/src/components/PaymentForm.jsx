"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, toast } from "@jamsr-ui/react";
import { RHFInput, RHFProvider } from "@jamsr-ui/rhf";
import api from "../api/client";
import { useForm } from "react-hook-form";
import { coerce, object } from "zod";

export const paymentSchema = object({
  amount: coerce.number().gt(0, "Amount must be greater than 0"),
});

export const PaymentForm = () => {
  const defaultValues = {
    amount: 1,
  };
  const methods = useForm({
    defaultValues,
    resolver: zodResolver(paymentSchema),
  });
  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const response = await api.post("/payments", { amount: data.amount });
    console.log(response);
    if (response.status === 200 && response.data.success === true) {
      window.open(response.data.paymentUrl);
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  });

  return (
    <RHFProvider
      methods={methods}
      className="flex flex-col gap-6"
      onSubmit={onSubmit}
      isPending={isSubmitting}
    >
      <RHFInput
        name="amount"
        variant="outlined"
        label="Enter amount"
        isNumberInput
      />
      <Button
        color="primary"
        radius="xl"
        type="submit"
        isLoading={isSubmitting}
      >
        Submit
      </Button>
    </RHFProvider>
  );
};
