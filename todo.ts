import { Effect, Console } from "effect";

// Simulate async fetch with 50% chance of failure
const fetchTodos = Effect.async<string[], string>((cb) => {
	setTimeout(() => {
		Math.random() > 0.5
			? cb(Effect.succeed(["Learn Effect.ts", "Build a project"]))
			: cb(Effect.fail("Failed to fetch todos"));
	}, 500);
});

const addTodo = (todo: string) =>
	Effect.async<void, string>((cb) => {
		setTimeout(() => cb(Effect.succeed(undefined)), 300);
	});

const program = fetchTodos.pipe(
	Effect.tap((todos) => Console.log("Fetched todos:", ...todos)),
	Effect.flatMap((todos) =>
		addTodo("Write Effect.ts project").pipe(
			Effect.tap(() => Console.log("Added new todo")),
			Effect.map(() => todos.concat("Write Effect.ts project"))
		)
	),
	Effect.tap((todos) => Console.log("Updated todos list:", ...todos)),
	Effect.catchAll((error) => Console.log("Error occurred:", error))
);

Effect.runPromise(program)
	.then(() => Console.log("Program completed"))
	.catch((error) => Console.error("Unexpected error:", error));
