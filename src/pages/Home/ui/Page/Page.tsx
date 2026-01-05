import { FC } from "react";
import Chart from "react-apexcharts";
import { months, sales, brands, overview, opps, ordersChart } from "./data";

const TOP_BG = "#171735"; // deep navy used for the dashboard background
const CARD_BG = "#22243a"; // card background
const ACCENT_BLUE = "#24a0ff"; // bright blue for bars/lines
const ACCENT_YELLOW = "#ffd166"; // yellow for 2020 bars

const formatMoney = (n: number) => {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}k`;
  return `$${n}`;
};

const barOptions = () => ({
  chart: {
    id: "sales-bar",
    toolbar: { show: false },
    background: TOP_BG,
  },
  colors: [ACCENT_BLUE, ACCENT_YELLOW],
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "50%",
      borderRadius: 4,
    },
  },
  dataLabels: { enabled: false },
  stroke: { show: false },
  xaxis: {
    categories: months,
    labels: { style: { colors: Array(months.length).fill("#9aa0b4") } },
    axisBorder: { show: false },
  },
  yaxis: {
    show: true,
    labels: { style: { colors: ["#9aa0b4"] } },
  },
  grid: { show: false },
  legend: { show: true, labels: { colors: "#9aa0b4" } },
  tooltip: { theme: "dark" },
  responsive: [
    {
      breakpoint: 768,
      options: { plotOptions: { bar: { columnWidth: "40%" } } },
    },
  ],
});

const salesSeries = [
  { name: "2021", data: sales.series2021 },
  { name: "2020", data: sales.series2020 },
];

const ordersSeries = [
  { name: "2021", data: ordersChart.series2021 },
  { name: "2020", data: ordersChart.series2020 },
];

const Home: FC = () => {
  return (
    <div className="p-6 bg-slate-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Sales Manager Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top large card spans 3 on small screens; we'll create a large visual card */}
        <div className="lg:col-span-2">
          <div style={{ background: TOP_BG }} className="rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-white text-lg font-semibold">INVOICE</div>
              <div className="text-sm text-slate-300">Sales YTD overview</div>
            </div>
            <div className="grid grid-cols-12 gap-6 items-start">
              {/* Left metric */}
              <div className="col-span-3">
                <div className="text-white">
                  <div className="text-4xl font-extrabold">{formatMoney(overview.invoiced)}</div>
                  <div className="text-sm opacity-80">{overview.invoicedLabel}</div>
                  <div className="mt-4">
                    <div className="h-2 bg-slate-700 rounded-full">
                      <div className="h-2 rounded-full" style={{ width: '95%', background: ACCENT_BLUE }} />
                    </div>
                    <div className="text-xs opacity-70 mt-1">95% of target</div>
                  </div>
                </div>
              </div>

              {/* Center big chart area */}
              <div className="col-span-6">
                <div className="bg-transparent rounded-md p-2">
                  <Chart options={barOptions()} series={salesSeries as any} type="bar" height={220} />
                </div>
              </div>

              {/* Right by brand */}
              <div className="col-span-3">
                <div className="text-white">
                  <div className="text-lg font-semibold mb-4">By brand</div>
                  <div className="flex flex-col gap-4">
                    {brands.map((b) => (
                      <div key={b.name} className="flex items-center justify-between">
                        <div className="w-2/3">
                          <div className="text-sm mb-1">{b.name}</div>
                          <div className="h-2 bg-slate-700 rounded-full">
                            <div
                              className="h-2 rounded-full"
                              style={{ width: `${Math.min(100, (b.value / brands[0].value) * 100)}%`, background: ACCENT_BLUE }}
                            />
                          </div>
                        </div>
                        <div className="text-sm ml-3">{formatMoney(b.value)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column (top-right stacked metrics) */}
        <div className="lg:col-span-1 space-y-6">
          <div style={{ background: CARD_BG }} className="rounded-xl p-4 text-white">
            <div className="text-sm">Opps at 90%</div>
            <div className="text-3xl font-bold mt-2">{opps.at90.count}</div>
            <div className="text-xl mt-1">{formatMoney(opps.at90.value)}</div>
          </div>

          <div style={{ background: CARD_BG }} className="rounded-xl p-4 text-white">
            <div className="text-sm">Opps created this month</div>
            <div className="text-3xl font-bold mt-2">{opps.thisMonth.count}</div>
            <div className="text-xl mt-1">{formatMoney(opps.thisMonth.value)}</div>
          </div>

          <div style={{ background: CARD_BG }} className="rounded-xl p-4 text-white">
            <div className="text-sm">Opps created this year</div>
            <div className="text-3xl font-bold mt-2">{opps.thisYear.count}</div>
            <div className="text-xl mt-1">{formatMoney(opps.thisYear.value)}</div>
          </div>
        </div>
      </div>

      {/* Second row: Orders chart + right small cards to match the image layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <div style={{ background: TOP_BG }} className="rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-white text-lg font-semibold">ORDERS</div>
              <div className="text-sm text-slate-300">Order KPIs & total order book</div>
            </div>

            <div className="grid grid-cols-12 gap-6">
              {/* Left KPI area: radial + total */}
              <div className="col-span-3 text-white flex flex-col items-start gap-4">
                <div className="w-full">
                  <div className="text-sm">Orders KPI</div>
                  <div className="mt-2 flex items-center gap-4">
                    <div style={{ width: 120 }}>
                      <Chart
                        options={{
                          chart: { sparkline: { enabled: true }, toolbar: { show: false }, animations: { enabled: false } },
                          plotOptions: { radialBar: { hollow: { size: '50%' } } },
                          colors: [ACCENT_BLUE],
                          legend: { show: false },
                        }}
                        series={[72]}
                        type="radialBar"
                        height={120}
                      />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{formatMoney(ordersChart.series2021.reduce((a,b)=>a+b,0))}</div>
                      <div className="text-sm opacity-80">Total orders (YTD)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: separate bar chart for orders */}
              <div className="col-span-9">
                <div className="bg-transparent rounded-md p-2">
                  <Chart options={barOptions()} series={ordersSeries as any} type="bar" height={260} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 flex flex-col gap-6">
          <div style={{ background: CARD_BG }} className="rounded-xl p-4 text-white">
            <div className="text-sm">Sales YTD</div>
            <div className="text-2xl font-bold mt-2">{formatMoney(overview.invoiced)}</div>
            <div className="text-xs opacity-70 mt-1">Powered by static data</div>
          </div>

          <div style={{ background: CARD_BG }} className="rounded-xl p-4 text-white">
            <div className="text-sm">Summary</div>
            <ul className="mt-2 text-sm space-y-1">
              <li>Leads: 1,234</li>
              <li>Converted: 256</li>
              <li>Churn: 3.2%</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
