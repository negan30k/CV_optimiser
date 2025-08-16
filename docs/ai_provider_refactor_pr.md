# AI Provider System Refactor

## PR Title
**feat: Add model override capability and multi-provider support to AI system**

## Summary
Refactored the AI provider system to support model selection per request while maintaining backward compatibility. Added templates for Anthropic and Gemini providers.

## Changes

### Core Updates
- Added provider-specific options classes (`OpenAIOptions`, `AnthropicOptions`, `GeminiOptions`) with model override capability
- Restructured config classes to separate common settings from provider-specific ones
- Updated OpenAI provider to support model override per request
- Fixed component factory to use correct config types

### New Provider Templates
- Created `AnthropicProvider` template with `ANTHROPIC_API_KEY` support
- Created `GeminiProvider` template with `GOOGLE_API_KEY` support
- Both follow consistent structure and support model override

### Backward Compatibility
- Existing code using `AIOptions` continues to work unchanged
- No breaking changes required for current implementations

## Usage

```python
# Model override per request
options = OpenAIOptions(model="gpt-3.5-turbo", temperature=0.7)
response = await provider.complete("Hello!", prompt_specific_options=options)

# Existing code still works
options = AIOptions(temperature=0.7)
response = await provider.complete("Hello!", prompt_specific_options=options)
```

## Files Changed
- `src/core/ports/secondary/ai_provider.py`
- `src/core/domain/config.py`
- `src/infrastructure/ai_providers/openai_provider.py`
- `src/infrastructure/ai_providers/mock_provider.py`
- `src/infrastructure/ai_providers/anthropic_provider.py` (new)
- `src/infrastructure/ai_providers/gemini_provider.py` (new)
- `src/infrastructure/components.py` 