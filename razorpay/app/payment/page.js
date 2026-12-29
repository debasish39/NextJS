import PayButton from "../components/PayButton";

export default function PaymentPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold mb-6">Razorpay Payment</h1>
      <PayButton />
    </div>
  );
}