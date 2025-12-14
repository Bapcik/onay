import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector, type RootState } from '../state/store';
import { fetchAggregatedDataList } from '../state/aggregatedData';

export const AggregatedData: React.FC = () => {
  const dispatch = useAppDispatch();

  const aggregatedDataList = useAppSelector((state: RootState) => state.aggregatedData.aggregatedDataList);

  useEffect(() => {
    dispatch(fetchAggregatedDataList());
  }, [dispatch]);

  const aggregatedData = aggregatedDataList?.data || {};

  return (
    <div>
      <table className="aggregated-table" style={{ width: '50%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Status</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(aggregatedData as Record<string, number>).map(([status, amount]) => (
            <tr key={status}>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{status}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
