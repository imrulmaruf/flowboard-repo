import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const api = axios.create({
  baseURL: "https://your-api.com",
});

export const useTasks = () => {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      const res = await api.get("/tasks");
      return res.data;
    },
  });
};

export const useAddTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newTask) => api.post("/tasks", newTask),

    onMutate: async (newTask) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] });

      const previous = queryClient.getQueryData(["tasks"]);

      queryClient.setQueryData(["tasks"], (old = []) => [
        ...old,
        newTask,
      ]);

      return { previous };
    },

    onError: (_err, _newTask, context) => {
      queryClient.setQueryData(["tasks"], context.previous);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};