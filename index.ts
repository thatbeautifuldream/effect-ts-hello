import { Effect, Console } from "effect";

const greet = Effect.succeed("Hello, Effect.ts!");

const program = greet.pipe(Effect.tap((message) => Console.log(message)));

Effect.runPromise(program)
	.then(() => {
		console.log("Effect executed successfully");
	})
	.catch((error) => {
		console.error("Effect failed with error:", error);
	});
