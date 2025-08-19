"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@jamsr-ui/react";
import { RHFInput, RHFProvider } from "@jamsr-ui/rhf";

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

  // const onSubmit = handleSubmit(async (data) => {
  //   const response = await createPayment(data);
  //   if (response.success === true) {
  //     window.open(response.paymentUrl);
  //     toast.success(response.message);
  //   } else {
  //     toast.error(response.message);
  //   }
  // });

  const onSubmit = handleSubmit((data) => {
    console.log(data);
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
