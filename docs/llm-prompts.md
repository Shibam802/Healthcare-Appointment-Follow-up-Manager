# LLM prompts

The OpenAI-compatible provider is configured by `LLM_BASE_URL`, `LLM_API_KEY`, and `LLM_MODEL`.

Pre-visit summaries request JSON containing `urgencyLevel`, `chiefComplaint`, and three `suggestedQuestions`. The system prompt explicitly states that output is preparation support—not diagnosis.

Post-visit summaries request patient-friendly JSON with a plain-language summary, medication schedule, and follow-up steps. The service never invents facts. Both services return a safe fallback object after provider failure so clinical workflows continue.
