const QUESTIONS = [
  {
    id: 1,
    q: "You are designing a Claude application that maintains user sessions across multi-turn conversations. The product team has asked how the application will handle session lifecycle: when sessions should expire, how state is reset, and how the application avoids carrying stale context into new conversations. How would you design session lifecycle?",
    options: [
      { text: "Define explicit session expiration rules, state reset triggers, and rules for starting fresh sessions so stale context does not leak into new conversations.", correct: true },
      { text: "Define a single short session timeout that applies across all conversations and treat the timeout as the application's complete session lifecycle mechanism.", correct: false },
      { text: "Define explicit session expiration rules but rely on users to start new conversations when they want fresh context, with no automatic reset triggers in the application.", correct: false },
      { text: "Define state reset triggers tied to specific application events but apply them across all sessions globally, with no per-session expiration rules.", correct: false }
    ]
  },
  {
    id: 2,
    q: "The product team has asked you to choose a Claude model for a new feature. The team has provided functional requirements but has not specified performance, cost, or quality targets. The team's product manager says, \"Use whatever model gives us the best results.\" How would you respond?",
    options: [
      { text: "Ask the product team to specify quality, latency, and cost targets, then select the model whose tradeoffs best fit those targets.", correct: true },
      { text: "Choose the largest, highest-capability Claude model, on the grounds that \"best results\" is most likely to mean highest quality.", correct: false },
      { text: "Run every Claude model on a representative sample and pick whichever scores best on a generic benchmark.", correct: false },
      { text: "Choose a mid-tier model and ship the feature, because mid-tier models work for most use cases without specified targets.", correct: false }
    ]
  },
  {
    id: 3,
    q: "Your Claude application is deployed to development, staging, and production environments. Each environment uses a different model version, different prompt versions, and different plugin dependencies, but the configuration is currently scattered across environment variables, hardcoded values, and undocumented setup scripts. How would you manage the configuration?",
    options: [
      { text: "Consolidate the configuration into a version-controlled system documenting model version pinning, prompt versioning, and plugin dependencies for each environment.", correct: true },
      { text: "Standardize all environments to use the same configuration values to eliminate the differences between development, staging, and production.", correct: false },
      { text: "Move all configuration into hardcoded application code to reduce reliance on external configuration sources that are difficult to track over time.", correct: false },
      { text: "Use the latest available model version everywhere and stop pinning model versions, on the grounds that pinning adds maintenance overhead the team should aim to reduce.", correct: false }
    ]
  },
  {
    id: 4,
    q: "A teammate has asked you to explain when a Skill would be the right choice over an MCP server. The teammate is unsure how the two differ in practice when both can be reused across teams. How would you explain the distinction?",
    options: [
      { text: "A Skill bundles prompts, scripts, and data into a package the model loads as a unit while an MCP server exposes resources, tools, and prompts through a standard client interface.", correct: true },
      { text: "A Skill is the older mechanism and an MCP server is the newer one, so the team should prefer an MCP server for any reusable capability that the team builds going forward.", correct: false },
      { text: "A Skill is preferable for cross-team reuse because it loads more efficiently than an MCP server during normal operation in the team's typical multi-team workloads.", correct: false },
      { text: "A Skill and an MCP server are equivalent extension mechanisms that the team can use interchangeably for any reusable capability that needs to be accessible across teams.", correct: false }
    ]
  },
  {
    id: 5,
    q: "Your Claude application has multi-step workflows where each step's output is needed only briefly before the agent moves on. The cumulative tool output is filling the context window with content that is no longer relevant. How would you handle the accumulating tool output?",
    options: [
      { text: "Apply tool output pruning to remove tool outputs that are no longer needed by later steps in the workflow.", correct: true },
      { text: "Switch to a smaller Claude model that processes context more efficiently and treat any quality loss as a tradeoff for the cost reduction.", correct: false },
      { text: "Keep every tool output in the context indefinitely so the agent has the full record of every step it has executed during the workflow.", correct: false },
      { text: "Apply prompt caching to the accumulated tool outputs so the application does not re-pay for the older content on each subsequent step.", correct: false }
    ]
  },
  {
    id: 6,
    q: "Your team's Claude application has been in production for a year, and the team has decided to formalize its testing strategy. Currently, the team writes ad-hoc tests for individual features but has no overall testing approach. What testing approach would you formalize?",
    options: [
      { text: "Define unit tests for individual functions, integration tests for the Claude integration, and end-to-end tests for critical user flows, applied consistently across the codebase.", correct: true },
      { text: "Continue writing ad-hoc tests as features ship and introduce a peer review step to ensure each test adequately covers the feature being released.", correct: false },
      { text: "Adopt a test-driven development practice where unit tests are written before each feature is implemented and must pass before code is merged.", correct: false },
      { text: "Define a single testing approach that uses end-to-end tests and apply it consistently across all new features as they are added to the codebase.", correct: false }
    ]
  },
  {
    id: 7,
    q: "Your team is preparing to roll out a configuration change that updates several prompt versions across a Claude application used by multiple downstream systems. The change has already been tested in staging, but the team has not assessed how the prompt change will affect each downstream system that depends on the application's output. What would you do before rolling out the change?",
    options: [
      { text: "Assess the configuration impact on each downstream system before rolling out, and coordinate with downstream system owners as needed.", correct: true },
      { text: "Limit the rollout to systems that were explicitly included in staging testing, and defer all other downstream systems until a later release cycle.", correct: false },
      { text: "Notify downstream system owners that a change is coming and schedule the rollout for the following week, without conducting a formal impact assessment.", correct: false },
      { text: "Document the prompt version changes in the application changelog and proceed with the rollout, treating the staging test results as sufficient evidence of impact across all downstream systems.", correct: false }
    ]
  },
  {
    id: 8,
    q: "You are setting up the configuration management approach for a new Claude Code project. Your team will use CLAUDE.md files and settings.json files to control behavior, and you want to make sure changes are tracked and reviewable. The configuration management approach would...",
    options: [
      { text: "Version-control CLAUDE.md and settings.json files alongside the project's source code, with changes reviewed through standard pull request workflows the team applies.", correct: true },
      { text: "Version-control CLAUDE.md alongside the project's source code and settings.json files in a separate repository from the project's source code.", correct: false },
      { text: "Version-control CLAUDE.md and settings.json files in a separate repository from the project's source code, so configuration evolves independently from the application code over time.", correct: false },
      { text: "Duplicate CLAUDE.md and settings.json files in multiple repositories to provide redundancy, on the grounds that a single source of truth is risky for project configuration.", correct: false }
    ]
  },
  {
    id: 9,
    q: "You are setting up a Claude application that will run a mix of multi-turn conversations and one-off requests. You want to use caching techniques to reduce token costs where they apply. A teammate suggests caching the model's output as well, so the application does not have to make duplicate Claude calls when similar queries arrive. You would apply prompt caching to...",
    options: [
      { text: "The static portions of prompts that are repeated across requests, such as system prompts, instructions, or shared context.", correct: true },
      { text: "Nothing, because prompt caching does not affect cost in any application that mixes multiturn conversations and one-off requests in a single deployment.", correct: false },
      { text: "Only the user's input portion of each request because user input is the part of the prompt that varies the most across the application's normal operation.", correct: false },
      { text: "The model's output, treating the response from each request as cacheable content the application can return on similar future queries.", correct: false }
    ]
  },
  {
    id: 10,
    q: "The team is debating whether to build a new capability as a custom tool or to use an existing built-in tool that nearly covers the use case but lacks one specific feature. How would you decide?",
    options: [
      { text: "Evaluate whether the missing feature can be addressed by extending the built-in tool or warrants a custom tool, then choose accordingly.", correct: true },
      { text: "Identify whether the team has previously built similar custom tools and use those precedents to determine which approach is more consistent with the existing codebase.", correct: false },
      { text: "Examine the custom tool option by scoping the implementation effort and determining whether the additional flexibility justifies the development and maintenance cost.", correct: false },
      { text: "Review the built-in tool's documentation and assess whether its existing capabilities are sufficient to cover the use case without any modification or extension.", correct: false }
    ]
  },
  {
    id: 11,
    q: "A teammate has asked how to extend Claude Code with a custom Skill that the team can invoke during sessions. The Skill consists of a set of instructions and a few support scripts the team wants Claude to be able to call when the Skill is loaded. Where is the right place to define the Skill?",
    options: [
      { text: "Define the Skill in a Skills directory recognized by Claude Code, where Claude can discover and load it during sessions for the team's repositories.", correct: true },
      { text: "Define the Skill as a long inline instruction at the top of every CLAUDE.md file in the team's repositories so Claude has access to it on every session.", correct: false },
      { text: "Define the Skill inside the application's source code as a regular library module and call it from the application code instead of from Claude Code.", correct: false },
      { text: "Define the Skill in a personal scratch directory on each developer's machine and load it manually before each Claude Code session that needs it.", correct: false }
    ]
  },
  {
    id: 12,
    q: "Your Claude application has been running for several conversation turns, and you notice the model occasionally references information that was discussed many turns ago but is no longer relevant. You suspect context drift is causing the model to weight stale content too heavily. How would you address the drift?",
    options: [
      { text: "Apply compaction to summarize older portions of the conversation so the gist remains while the specifics carry less weight.", correct: true },
      { text: "Truncate the conversation so the model sees only the most recent turn during each subsequent response.", correct: false },
      { text: "Reset the conversation after every turn so the model loses all prior turns when generating a response.", correct: false },
      { text: "Increase the context window size so all turns of the conversation remain visible to the model in full detail.", correct: false }
    ]
  },
  {
    id: 13,
    q: "A teammate has submitted a pull request that adds a Claude-powered feature to your service. The code works, but the prompt and model selection are hard-coded inline, error handling is missing, and there are no tests for the integration. What would you request during code review?",
    options: [
      { text: "Request changes that move prompt and model configuration to a configurable location, add error handling for Claude API failures, and add tests for the integration.", correct: true },
      { text: "Approve the pull request and add the missing pieces yourself in a follow-up commit so the teammate can move on to other work immediately.", correct: false },
      { text: "Request changes that move prompt and model configuration to a configurable location and add tests, treating the missing error handling as a follow-up release item.", correct: false },
      { text: "Approve the pull request as-is, on the grounds that the feature works in the happy path and the missing pieces can be added in follow-up commits.", correct: false }
    ]
  },
  {
    id: 14,
    q: "Your team is integrating Claude into an existing REST API service. The service handles concurrent requests, and you are deciding how to structure the Claude API calls within the existing async codebase. How would you structure the Claude calls?",
    options: [
      { text: "Use the Claude SDK's async client and structure Claude calls as awaitable operations alongside the rest of the service's async code.", correct: true },
      { text: "Replace the existing async REST service with a synchronous service to match the call style of synchronous Claude SDK clients.", correct: false },
      { text: "Make synchronous Claude API calls and block the async event loop until each call completes before processing the next request.", correct: false },
      { text: "Run Claude API calls in a separate thread pool isolated from the rest of the service so the main event loop is not affected.", correct: false }
    ]
  },
  {
    id: 15,
    q: "Your team's Claude agent has accumulated several customizations that bypass the SDK's defaults, including custom history management, retry logic, and error handling. A new team member has proposed reverting all the customizations to maintain the codebase more easily. The tech lead disagrees and says each customization was added for a reason. How would you advise the team?",
    options: [
      { text: "Decide on each customization individually based on its original reason and the SDK's current capabilities.", correct: true },
      { text: "Keep all customizations, trusting that the tech lead's original reasoning is still valid.", correct: false },
      { text: "Migrate the agent off the SDK and rebuild it with a custom loop.", correct: false },
      { text: "Revert all customizations to the SDK's defaults to standardize the codebase.", correct: false }
    ]
  },
  {
    id: 16,
    q: "The Claude application your team built has grown over six months, and the prompt-handling code has accumulated duplication and tangled control flow. The functionality is working, but new features are getting harder to add. How would you address this?",
    options: [
      { text: "Plan a refactoring pass to consolidate duplicated logic, separate concerns, and simplify control flow before adding new features.", correct: true },
      { text: "Refactor the prompt-handling code in small increments as part of each new feature ticket, treating the cleanup as a side effect of feature work.", correct: false },
      { text: "Continue adding features and plan a refactoring pass after the next two release cycles when the team has more bandwidth for internal work.", correct: false },
      { text: "Move all the prompt-handling code into a single large function to reduce the number of files developers have to navigate when reading the code.", correct: false }
    ]
  },
  {
    id: 17,
    q: "Your Claude application's content policy specifies categories of content it should not produce under any circumstance. The application currently has no mechanism to enforce this policy, and content matching these categories is appearing in the application's output. How would you enforce the content policy?",
    options: [
      { text: "Add deterministic output filtering that checks responses against the content policy before they reach users.", correct: true },
      { text: "Move enforcement to users by asking them to report content policy violations after the violating content has already reached them in the application's responses.", correct: false },
      { text: "Remove the content policy entirely and let any output reach users during normal operation, accepting whatever content the application produces in response to incoming traffic.", correct: false },
      { text: "Enhance the system prompt to contain explicit instructions for the categories to avoid, complete with examples of each category. Treat the strengthened prompt as the primary enforcement mechanism for the application's content policy across all responses.", correct: false }
    ]
  },
  {
    id: 18,
    q: "Your Claude application uses tool calling to fetch patient data and generate summary reports. The flow occasionally fails because the model returns a tool_use block that references arguments not present in the schema, and your application code does not handle this case gracefully. How would you address this?",
    options: [
      { text: "Validate the tool_use block's arguments against the tool schema before dispatching the tool and handle invalid arguments as a recognized error path.", correct: true },
      { text: "Stop using tool calling entirely and replace tools with prompted text generation that asks the model to describe what it would do.", correct: false },
      { text: "Log invalid tool_use blocks when they occur and allow the tool dispatch to proceed, relying on the tool's own error handling to surface failures back to the application.", correct: false },
      { text: "Retry the same request repeatedly until the model returns a valid tool_use block that matches the schema as expected.", correct: false }
    ]
  },
  {
    id: 19,
    q: "You are designing a Claude application that processes user-submitted text. Some of that text could include sensitive information such as account numbers or passwords that the application should not send to Claude. How would you design the application?",
    options: [
      { text: "Define the application boundary explicitly, identify what content can leave the boundary for Claude, and add filtering or redaction at the boundary.", correct: true },
      { text: "Add a prompt instruction in the system prompt specifying the categories of sensitive information Claude should disregard when processing user-submitted text.", correct: false },
      { text: "Log all user-submitted text before it is sent to Claude and review the logs periodically to identify whether sensitive information is reaching the model.", correct: false },
      { text: "Apply filtering at the boundary for the most commonly observed sensitive data patterns and expand coverage to additional patterns based on findings from production monitoring.", correct: false }
    ]
  },
  {
    id: 20,
    q: "Your team is preparing a new Claude application for production, and the product team has asked for a cost projection. The team needs to estimate the cost based on expected request volume, average input length, and average output length. How would you build the projection?",
    options: [
      { text: "Build a cost model that combines expected request volume, average input tokens, average output tokens, the chosen model's pricing, and any caching benefits.", correct: true },
      { text: "Build a cost model that combines expected request volume and average input tokens, treating output tokens as a small enough share of cost to leave out of the projection.", correct: false },
      { text: "Build a cost model that uses the average per-request cost from a similar Claude application the team built last year, scaling that figure by expected request volume.", correct: false },
      { text: "Build a cost model based on expected request volume and the chosen model's pricing, treating average input and output token counts as variables to be estimated post-launch.", correct: false }
    ]
  },
  {
    id: 21,
    q: "You are configuring Claude Code for a new project. The team needs to set permissions, default model selections, and environment-specific behavior at the project level so the configuration is consistent across all developers working on the repository. The Claude Code mechanism you would use is...",
    options: [
      { text: "The settings.json file, scoped at the project level so the configuration applies consistently across developers and persists with the repository.", correct: true },
      { text: "A system prompt embedded in every Claude Code conversation by each developer at the start of every session in the project.", correct: false },
      { text: "A shared spreadsheet that lists configuration values for team members to reference and update by hand as the project evolves.", correct: false },
      { text: "Environment variables that each developer sets on their own machine when working with Claude Code on the project.", correct: false }
    ]
  },
  {
    id: 22,
    q: "You are designing a Claude application that will process customer support tickets in two stages: a triage stage that classifies tickets and a response stage that drafts replies. The team is debating whether to use a single Claude call that handles both stages or separate Claude calls for each stage. How would you structure the application?",
    options: [
      { text: "Use separate Claude calls for triage and response, because each stage has distinct inputs, outputs, and success criteria that benefit from focused prompts.", correct: true },
      { text: "Use multiple Claude calls in parallel that each draft a complete ticket reply, then have a fourth Claude call select the best one to send to the customer.", correct: false },
      { text: "Use a single Claude call for both stages, on the grounds that a single call is cheaper than multiple calls in any production Claude application setup.", correct: false },
      { text: "Use a single Claude call for triage and then use a non-Claude rule-based system for response generation, on the grounds that rule-based systems are more reliable for drafting replies.", correct: false }
    ]
  },
  {
    id: 23,
    q: "A teammate has asked you to explain why the team's Claude application is billed for output tokens at a different rate than input tokens. They had assumed the rate was the same for both. How would you explain the difference?",
    options: [
      { text: "Output tokens are typically billed at a higher rate than input tokens, and cost models for the application should reflect both rates separately.", correct: true },
      { text: "Output tokens are typically billed at a lower rate than input tokens, because output tokens are cheaper to produce than input tokens are to process.", correct: false },
      { text: "Output tokens are typically billed at the same rate as input tokens, and the apparent rate difference is a billing error to report to Anthropic.", correct: false },
      { text: "Output tokens are not billed at all, because cost is determined entirely by the input tokens sent to the model on each request.", correct: false }
    ]
  },
  {
    id: 24,
    q: "You are choosing a Claude model for a high-volume classification task. Each classification is straightforward, latency requirements are tight, and per-request cost matters at scale. Which model would you choose?",
    options: [
      { text: "A smaller, faster Claude model, because the task is straightforward and the workload prioritizes latency and per-request cost at scale.", correct: true },
      { text: "The largest, highest-capability Claude model, to maximize quality on every classification the application produces during normal operation across all requests.", correct: false },
      { text: "Multiple Claude models in series, where each request runs through more than one model and the application combines the outputs into a final classification.", correct: false },
      { text: "A mid-tier Claude model selected by default, because mid-tier models balance quality and cost in a way the team can apply across most tasks.", correct: false }
    ]
  },
  {
    id: 25,
    q: "Your Claude agent has access to a tool that retrieves customer records. A teammate has noticed that the agent occasionally calls the tool with arguments the schema does not declare, and the tool's downstream service returns an error each time. The teammate proposes loosening the schema so the tool accepts whatever arguments the model produces. How would you respond?",
    options: [
      { text: "Keep the schema strict, validate arguments before dispatching, and return a structured error so the agent can retry.", correct: true },
      { text: "Loosen the schema as the teammate proposed so the downstream service receives every call the agent makes during normal operation.", correct: false },
      { text: "Remove the schema entirely and rely on the downstream service to reject invalid calls, treating the downstream service as the team's primary enforcement layer.", correct: false },
      { text: "Add a system prompt instruction telling the model to produce schema-conforming arguments, treating the prompt instruction as the primary mechanism for keeping the agent's tool calls valid.", correct: false }
    ]
  },
  {
    id: 26,
    q: "You are setting up a Claude application that will run a mix of multi-turn conversations and one-off requests. You want to use caching techniques to reduce token costs where they apply. A teammate suggests caching the model's output as well, so the application does not have to make duplicate Claude calls when similar queries arrive. You would apply prompt caching to...",
    options: [
      { text: "The static portions of prompts that are repeated across requests, such as system prompts, instructions, or shared context.", correct: true },
      { text: "Nothing, because prompt caching does not affect cost in any application that mixes multiturn conversations and one-off requests in a single deployment.", correct: false },
      { text: "Only the user's input portion of each request because user input is the part of the prompt that varies the most across the application's normal operation.", correct: false },
      { text: "The model's output, treating the response from each request as cacheable content the application can return on similar future queries.", correct: false }
    ]
  },
  {
    id: 27,
    q: "You are setting up Claude Code for a new project repository. Your team has shared coding standards, preferred libraries, and project-specific context that every developer working on the repository should have available when they use Claude Code. How would you set this up?",
    options: [
      { text: "Initialize Claude Code in the repository and document the standards and project-specific context in a CLAUDE.md file at the repository root.", correct: true },
      { text: "Configure Claude Code through environment variables that each developer sets on their own machine when they begin working in the repository.", correct: false },
      { text: "Add the coding standards and project context to the repository's existing README file and direct developers to reference it when starting Claude Code sessions.", correct: false },
      { text: "Document the standards in a separate wiki page maintained outside the repository so the documentation stays decoupled from the source code.", correct: false }
    ]
  }
];