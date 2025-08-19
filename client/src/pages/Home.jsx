import { Card, CardContent, CardHeader } from "@jamsr-ui/react";
import { PaymentForm } from "../components/PaymentForm";

export default function Home() {
  return (
    <div className="grow flex flex-col items-center justify-center mt-10">
      <div className="max-w-md w-full">
        <Card radius="2xl" className="shadow-md">
          <CardHeader heading="Make Payment" />
          <CardContent>
            <PaymentForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
