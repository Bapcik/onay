import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector, type RootState } from "../state/store";
import type { IPayment } from "../interfaces/payment.interface";
import { fetchPaymentList } from "../state/payment";

export const PaymentsList: React.FC = () => {
  const dispatch = useAppDispatch();
  
  const paymentsList = useAppSelector((state: RootState) => state.payments.paymentsList);

  const [filter, setFilter] = useState<string>("ALL");

  useEffect(() => {
    dispatch(fetchPaymentList(filter));
  }, [dispatch, filter]);

  const payments: IPayment[] = paymentsList?.data || [];

  const filteredPayments = payments.filter(
    (payment) => filter === "ALL" || payment.status === filter
  );

  return (
<div>
  <select value={filter} onChange={(e) => setFilter(e.target.value)}>
    <option value="ALL">All</option>
    <option value="NEW">NEW</option>
    <option value="SUCCESS">SUCCESS</option>
    <option value="ERROR">ERROR</option>
  </select>

  <table className="payments-table" style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
    <thead>
      <tr>
        <th style={{ border: "1px solid #ccc", padding: "8px" }}>Terminal ID</th>
        <th style={{ border: "1px solid #ccc", padding: "8px" }}>Amount</th>
        <th style={{ border: "1px solid #ccc", padding: "8px" }}>Currency</th>
        <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
        <th style={{ border: "1px solid #ccc", padding: "8px" }}>Timestamp</th>
      </tr>
    </thead>
    <tbody>
      {filteredPayments.map((payment) => (
        <tr key={payment.id}>
          <td style={{ border: "1px solid #ccc", padding: "8px" }}>{payment.terminalId}</td>
          <td style={{ border: "1px solid #ccc", padding: "8px" }}>{payment.amount}</td>
          <td style={{ border: "1px solid #ccc", padding: "8px" }}>{payment.currency}</td>
          <td style={{ border: "1px solid #ccc", padding: "8px" }}>{payment.status}</td>
          <td style={{ border: "1px solid #ccc", padding: "8px" }}>{payment.timestamp}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

  );
};

