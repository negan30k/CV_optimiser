# AI Provider Usage Examples

This document demonstrates how to use the refactored AI provider system with enhanced flexibility for model selection.

## Basic Usage

### Default Model Usage
```python
from src.core.domain.config import OpenAIConfig
from src.infrastructure.ai_providers.openai_provider import OpenAIProvider

# Configure with default model
config = OpenAIConfig(model_name="gpt-4o")
provider = OpenAIProvider(config)

# Use default model
response = await provider.complete("Hello, world!")
```

### Override Model Per Request
```python
from src.core.ports.secondary.ai_provider import OpenAIOptions

# Override model for specific request
options = OpenAIOptions(
    temperature=0.7,
    max_tokens=1000,
    model="gpt-3.5-turbo"  # Override default model
)
response = await provider.complete("Hello, world!", prompt_specific_options=options)
```

### Provider-Specific Options
```python
# OpenAI-specific options
openai_options = OpenAIOptions(
    temperature=0.3,
    max_tokens=500,
    model="gpt-4-turbo"
)

# Anthropic-specific options (when implemented)
anthropic_options = AnthropicOptions(
    temperature=0.3,
    max_tokens=500,
    model="claude-3-opus"
)
```

## Configuration Examples

### OpenAI Configuration
```python
from src.core.domain.config import OpenAIConfig

config = OpenAIConfig(
    model_name="gpt-4o",
    temperature=0.1,
    max_tokens=2000,
    api_version="2024-02-15"
)
```

### Anthropic Configuration (Future)
```python
from src.core.domain.config import AnthropicConfig

config = AnthropicConfig(
    model_name="claude-3-sonnet-20240229",
    temperature=0.1,
    max_tokens=2000
)
```

## Benefits of This Approach

1. **Backward Compatibility**: Existing code using `AIOptions` continues to work
2. **Provider Flexibility**: Each provider can have specific options while sharing common ones
3. **Model Override**: Can override the default model per request
4. **Type Safety**: Provider-specific options provide better type hints
5. **Extensibility**: Easy to add new providers with their specific configurations

## Migration Guide

### Before (Old Code)
```python
# Old way - no model override
response = await provider.complete("Hello!")
```

### After (New Code)
```python
# New way - with model override capability
options = OpenAIOptions(model="gpt-3.5-turbo")
response = await provider.complete("Hello!", prompt_specific_options=options)
```

### Backward Compatible (Still Works)
```python
# Still works with generic AIOptions
options = AIOptions(temperature=0.7)
response = await provider.complete("Hello!", prompt_specific_options=options)
``` 