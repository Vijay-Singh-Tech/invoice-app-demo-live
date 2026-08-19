"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type LineItem = {
  id: number;
  description: string;
  amount: string;
};

let nextId = 1;

export default function Home() {
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [clientName, setClientName] = useState("");
  const [lineItems, setLineItems] = useState<LineItem[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const total = lineItems.reduce(
    (sum, item) => sum + (parseFloat(item.amount) || 0),
    0
  );

  const addLineItem = () => {
    setLineItems([...lineItems, { id: nextId++, description: "", amount: "" }]);
  };

  const updateLineItem = (
    id: number,
    field: "description" | "amount",
    value: string
  ) => {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const handleSendInvoice = async () => {
    setStatus("sending");
    setErrorMessage("");

    const { error } = await supabase.from("invoices").insert({
      invoice_number: invoiceNumber,
      company_name: "Company Name",
      company_address: "Address",
      client_name: clientName,
      line_items: lineItems.map(({ description, amount }) => ({
        description,
        amount: parseFloat(amount) || 0,
      })),
      total,
      status: "Sent",
    });

    if (error) {
      setStatus("error");
      setErrorMessage(error.message);
    } else {
      setStatus("sent");
      alert("Invoice sent!");
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-8 py-16 px-8">
        <header className="text-center">
          <h1 className="text-3xl font-semibold">Company Name</h1>
          <p className="text-zinc-600 dark:text-zinc-400">Address</p>
        </header>

        <div className="flex flex-col gap-4">
          <label className="flex items-center gap-2">
            <span className="font-medium">New Invoice #</span>
            <input
              type="text"
              className="flex-1 border-b border-zinc-400 bg-transparent outline-none"
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
            />
          </label>
          <label className="flex items-center gap-2">
            <span className="font-medium">Client Name</span>
            <input
              type="text"
              className="flex-1 border-b border-zinc-400 bg-transparent outline-none"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
          </label>
        </div>

        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-zinc-400 text-left">
              <th className="py-2 font-medium">S.No</th>
              <th className="py-2 font-medium">Line Item</th>
              <th className="py-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {lineItems.map((item, index) => (
              <tr key={item.id} className="border-b border-zinc-200 dark:border-zinc-800">
                <td className="py-2">{index + 1}</td>
                <td className="py-2">
                  <input
                    type="text"
                    className="w-full bg-transparent outline-none"
                    value={item.description}
                    onChange={(e) =>
                      updateLineItem(item.id, "description", e.target.value)
                    }
                  />
                </td>
                <td className="py-2 text-right">
                  <input
                    type="number"
                    className="w-full bg-transparent text-right outline-none"
                    value={item.amount}
                    onChange={(e) =>
                      updateLineItem(item.id, "amount", e.target.value)
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          type="button"
          onClick={addLineItem}
          className="self-start text-sm font-medium text-zinc-700 hover:underline dark:text-zinc-300"
        >
          + Add Line Item
        </button>

        <div className="flex justify-end border-t border-zinc-400 pt-2">
          <span className="font-medium">Total: ${total.toFixed(2)}</span>
        </div>

        <button
          type="button"
          onClick={handleSendInvoice}
          disabled={status === "sending"}
          className="self-start rounded border border-zinc-400 px-5 py-2 font-medium hover:bg-black/[.04] disabled:opacity-50 dark:hover:bg-white/[.08]"
        >
          {status === "sending" ? "Sending..." : "Send Invoice"}
        </button>

        {status === "sent" && (
          <p className="text-green-600">Invoice sent successfully.</p>
        )}
        {status === "error" && (
          <p className="text-red-600">Error: {errorMessage}</p>
        )}
      </main>
    </div>
  );
}
