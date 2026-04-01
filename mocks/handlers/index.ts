// src/mocks/handlers.ts
import { http, HttpResponse } from "msw";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pageIndex: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

// Simple in-memory store for development
export let mockTodos: Todo[] = [
  { id: "1", text: "Configure Mantine Theme", completed: true },
  { id: "2", text: "Build Todo App", completed: false },
  { id: "3", text: "Set up Redux Toolkit", completed: true },
  { id: "4", text: "Write unit tests for Auth service", completed: false },
  { id: "5", text: "Refactor API utility functions", completed: false },
  { id: "6", text: "Fix hydration error in Next.js", completed: true },
  { id: "7", text: "Optimize image loading performance", completed: false },
  { id: "8", text: "Design landing page hero section", completed: true },
  { id: "9", text: "Implement dark mode toggle", completed: false },
  { id: "10", text: "Update README documentation", completed: true },
  { id: "11", text: "Deploy staging environment", completed: false },
  { id: "12", text: "Grocery shopping: milk, eggs, bread", completed: true },
  { id: "13", text: "Schedule dentist appointment", completed: false },
  { id: "14", text: "Review pull requests from team", completed: true },
  { id: "15", text: "Research Tailwind CSS plugins", completed: false },
  { id: "16", text: "Clean kitchen countertops", completed: true },
  { id: "17", text: "Pay monthly electricity bill", completed: false },
  { id: "18", text: "Walk the dog for 30 minutes", completed: true },
  { id: "19", text: "Plan weekend hiking trip", completed: false },
  { id: "20", text: "Backup local database", completed: true },
  { id: "21", text: "Learn Framer Motion basics", completed: false },
  { id: "22", text: "Buy birthday gift for Sarah", completed: false },
  { id: "23", text: "Prepare presentation slides", completed: true },
  { id: "24", text: "Update LinkedIn profile", completed: false },
  { id: "25", text: "Wash the car", completed: true },
  { id: "26", text: "Organize home office desk", completed: false },
  { id: "27", text: "Read two chapters of 'Clean Code'", completed: true },
  { id: "28", text: "Implement OAuth2 with Google", completed: false },
  { id: "29", text: "Fix z-index issues on Modal", completed: true },
  { id: "30", text: "Configure CI/CD pipeline", completed: false },
  { id: "31", text: "Water the indoor plants", completed: false },
  { id: "32", text: "Practice guitar for 20 minutes", completed: true },
  { id: "33", text: "Check browser compatibility", completed: false },
  { id: "34", text: "Set up Sentry error tracking", completed: true },
  { id: "35", text: "Draft weekly newsletter", completed: false },
  { id: "36", text: "Call mom for her birthday", completed: true },
  { id: "37", text: "Debug memory leak in useEffect", completed: false },
  { id: "38", text: "Apply for conference talk", completed: false },
  { id: "39", text: "Renew domain registration", completed: true },
  { id: "40", text: "Organize digital photos", completed: false },
  { id: "41", text: "Try out new pasta recipe", completed: true },
  { id: "42", text: "Audit accessibility (WCAG)", completed: false },
  { id: "43", text: "Update Node.js to LTS version", completed: true },
  { id: "44", text: "Schedule team 1-on-1s", completed: false },
  { id: "45", text: "Clear out email inbox", completed: false },
  { id: "46", text: "Research TypeScript 5.0 features", completed: true },
  { id: "47", text: "Go to the gym - Leg day", completed: false },
  { id: "48", text: "Fix CSS grid layout on mobile", completed: true },
  { id: "49", text: "Write blog post about React hooks", completed: false },
  { id: "50", text: "Meditate for 10 minutes", completed: true },
  { id: "51", text: "Finalize project budget", completed: false },
  { id: "52", text: "Take out the recycling", completed: true },
];

export const handlers = [
  // GET /tasks
  http.get("/api/tasks", ({ request }) => {
    const url = new URL(request.url);
    const pageIndexParam = url.searchParams.get("pageIndex");
    const pageSizeParam = url.searchParams.get("pageSize");
    const sortByParam = url.searchParams.get("sortBy"); // e.g., "text" or "id"
    const sortDescParam = url.searchParams.get("sortDesc"); // e.g., "true" or "false"

    let results = [...mockTodos];

    // Apply sorting if provided
    if (sortByParam) {
      const sortKey = sortByParam as keyof Todo;
      const isDesc = sortDescParam === "true";

      results.sort((a, b) => {
        const aValue = a[sortKey];
        const bValue = b[sortKey];

        // Handle string sorting
        if (typeof aValue === "string" && typeof bValue === "string") {
          return isDesc
            ? bValue.localeCompare(aValue)
            : aValue.localeCompare(bValue);
        }

        // Handle boolean sorting
        if (typeof aValue === "boolean" && typeof bValue === "boolean") {
          return isDesc ? (bValue ? 1 : -1) : aValue ? 1 : -1;
        }

        // Default comparison
        if (aValue < bValue) return isDesc ? 1 : -1;
        if (aValue > bValue) return isDesc ? -1 : 1;
        return 0;
      });
    }

    // If pagination parameters are provided, apply pagination
    if (pageIndexParam !== null && pageSizeParam !== null) {
      const pageIndex = parseInt(pageIndexParam, 10);
      const pageSize = parseInt(pageSizeParam, 10);

      // Validate pagination parameters
      if (
        isNaN(pageIndex) ||
        isNaN(pageSize) ||
        pageIndex < 0 ||
        pageSize <= 0
      ) {
        return HttpResponse.json(
          { error: "Invalid pagination parameters" },
          { status: 400 },
        );
      }

      const total = results.length;
      const totalPages = Math.ceil(total / pageSize);

      // Validate pageIndex
      if (pageIndex >= totalPages && total > 0) {
        return HttpResponse.json(
          { error: "Page index out of range" },
          { status: 400 },
        );
      }

      const startIndex = pageIndex * pageSize;
      const endIndex = startIndex + pageSize;
      const paginatedData = results.slice(startIndex, endIndex);

      return HttpResponse.json({
        data: paginatedData,
        pageIndex,
        pageSize,
        total,
        totalPages,
      } as PaginatedResponse<Todo>);
    }

    // Return all todos if no pagination parameters
    return HttpResponse.json(mockTodos);
  }),

  // POST /tasks
  http.post("/api/tasks", async ({ request }) => {
    const newTodo = (await request.json()) as Todo;
    mockTodos.push(newTodo);
    return HttpResponse.json(newTodo, { status: 201 });
  }),

  // DELETE /tasks/:id
  http.delete("/api/tasks/:id", ({ params }) => {
    const { id } = params;
    mockTodos = mockTodos.filter((t) => t.id !== id);
    return new HttpResponse(null, { status: 204 });
  }),

  http.patch("/api/tasks/:id", async ({ params, request }) => {
    const { id } = params;
    const updates = (await request.json()) as Partial<Todo>;

    const index = mockTodos.findIndex((t) => t.id === id);

    if (index !== -1) {
      mockTodos[index] = { ...mockTodos[index], ...updates };
      return HttpResponse.json(mockTodos[index]);
    }

    return new HttpResponse(null, { status: 404 });
  }),
];
