import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  CartesianGrid
} from "recharts";

export default function Dashboard() {

  const tasks = useSelector((state) => state.tasks) || [];

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === "Done").length;
  const overdueTasks = tasks.filter(
    t => t.due && new Date(t.due) < new Date() && t.status !== "Done"
  ).length;

  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 40;

  const statusOrder = ["To Do", "In Progress", "Review", "Done"];

  const COLORS = ["#94a3b8", "#6366f1", "#f59e0b", "#10b981"];

  const statusBreakdown = statusOrder.map((status, idx) => ({
    name: status,
    value: tasks.filter((t) => t.status === status).length,
    color: COLORS[idx],
  }));

  const pieData =
    statusBreakdown.reduce((sum, s) => sum + s.value, 0) === 0
      ? [
          { name: "To Do", value: 25, color: COLORS[0] },
          { name: "In Progress", value: 35, color: COLORS[1] },
          { name: "Review", value: 20, color: COLORS[2] },
          { name: "Done", value: 20, color: COLORS[3] },
        ]
      : statusBreakdown;

  const assignees = [...new Set(tasks.map((t) => t.assignee).filter(Boolean))];

  const workloadData = assignees.map((a) => ({
    name: a,
    tasks: tasks.filter((t) => t.assignee === a).length,
  }));

  const barData =
    workloadData.length === 0
      ? [
          { name: "Alice", tasks: 6 },
          { name: "Bob", tasks: 4 },
          { name: "Charlie", tasks: 5 },
          { name: "David", tasks: 3 },
        ]
      : workloadData;

  const weeklyData = [
    { day: "Mon", tasks: 3 },
    { day: "Tue", tasks: 5 },
    { day: "Wed", tasks: 4 },
    { day: "Thu", tasks: 6 },
    { day: "Fri", tasks: 7 },
    { day: "Sat", tasks: 2 },
    { day: "Sun", tasks: 3 },
  ];

  return (

    <div className="space-y-8">

      <h1 className="text-3xl font-semibold text-gray-800">
        Dashboard
      </h1>

     

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {[
          { label: "Total Tasks", value: totalTasks },
          { label: "Completion Rate", value: `${completionRate}%` },
          { label: "Overdue Tasks", value: overdueTasks },
          { label: "Active Members", value: assignees.length || 4 },
        ].map((card, i) => (

          <motion.div
            key={card.label}
            whileHover={{ y: -4 }}
            className="bg-white p-6 rounded-xl border shadow-sm"
          >

            <p className="text-sm text-gray-500">
              {card.label}
            </p>

            <p className="text-3xl font-semibold mt-2 text-gray-800">
              {card.value}
            </p>

          </motion.div>

        ))}

      </div>


    

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        
        <div className="bg-white p-6 rounded-xl border shadow-sm">

          <h2 className="text-lg font-medium text-gray-700 mb-4">
            Task Status
          </h2>

          <div className="h-72">

            <ResponsiveContainer>

              <PieChart>

                <Pie
                  data={pieData}
                  dataKey="value"
                  innerRadius={65}
                  outerRadius={95}
                >

                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}

                </Pie>

                <Tooltip />
                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

        

        <div className="bg-white p-6 rounded-xl border shadow-sm">

          <h2 className="text-lg font-medium text-gray-700 mb-4">
            Team Workload
          </h2>

          <div className="h-72">

            <ResponsiveContainer>

              <BarChart data={barData}>

                <XAxis dataKey="name" />

                <YAxis allowDecimals={false} />

                <Tooltip />

                <Bar
                  dataKey="tasks"
                  fill="#6366f1"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>


     

      <div className="bg-white p-6 rounded-xl border shadow-sm">

        <h2 className="text-lg font-medium text-gray-700 mb-4">
          Weekly Productivity
        </h2>

        <div className="h-72">

          <ResponsiveContainer>

            <LineChart data={weeklyData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="tasks"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 4 }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}