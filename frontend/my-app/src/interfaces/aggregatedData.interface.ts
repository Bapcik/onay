export interface IAggregatedPayments {
  [status: string]: number;
}

export interface IAggregatedPaymentsResponse {
  success: boolean;
  data: IAggregatedPayments;
}
