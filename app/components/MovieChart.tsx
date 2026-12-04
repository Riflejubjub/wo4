
'use client';

import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

type MovieData = {
  release_year: number;
  domestic_sales: string;
  international_sales: string;
  world_wide_sales: string;
};

export default function MovieChart() {
  const [movies, setMovies] = useState<MovieData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch('/api/movies');
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error('ไม่สามารถโหลดข้อมูลได้');
        }

        setMovies(result.data);
      } catch {
        setError('เกิดข้อผิดพลาดในการโหลดข้อมูล');
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  if (loading) return <p>กำลังโหลดข้อมูล...</p>;
  if (error) return <p>{error}</p>;

  const chartData = {
    labels: movies.map((movie) => movie.release_year),
    datasets: [
      {
        label: 'Domestic Sales',
        data: movies.map(
          (movie) => Number(movie.domestic_sales) / 1_000_000_000
        ),
        borderColor: '#2563eb',
        backgroundColor: '#2563eb',
        borderWidth: 2,
        tension: 0.3,
      },
      {
        label: 'International Sales',
        data: movies.map(
          (movie) => Number(movie.international_sales) / 1_000_000_000
        ),
        borderColor: '#16a34a',
        backgroundColor: '#16a34a',
        borderWidth: 2,
        tension: 0.3,
      },
      {
        label: 'Worldwide Sales',
        data: movies.map(
          (movie) => Number(movie.world_wide_sales) / 1_000_000_000
        ),
        borderColor: '#dc2626',
        backgroundColor: '#dc2626',
        borderWidth: 2,
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Movie Sales Comparison by Year',
      },
      tooltip: {
        callbacks: {
          label: (context: any) =>
            `${context.dataset.label}: $${context.parsed.y.toFixed(2)} Billion`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Sales (Billion USD)',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Release Year',
        },
      },
    },
  };

  return (
    <div style={{ width: '100%', height: '500px' }}>
      <Line data={chartData} options={options} />
    </div>
  );
}
