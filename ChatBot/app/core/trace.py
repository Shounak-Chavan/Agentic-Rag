import contextvars
from typing import List, Set

_steps_var = contextvars.ContextVar("steps", default=None)
_tools_called_var = contextvars.ContextVar("tools_called", default=None)

def init_trace():
    _steps_var.set([])
    _tools_called_var.set(set())

def add_step(step: str):
    steps = _steps_var.get()
    if steps is not None:
        steps.append(step)

def record_tool_call(tool_name: str):
    tools = _tools_called_var.get()
    if tools is not None:
        tools.add(tool_name)
    add_step(f"Selected {tool_name} tool")

def clear_tools_called():
    _tools_called_var.set(set())

def get_tools_called() -> Set[str]:
    tools = _tools_called_var.get()
    return tools if tools is not None else set()

def get_steps() -> List[str]:
    steps = _steps_var.get()
    return list(steps) if steps is not None else []
