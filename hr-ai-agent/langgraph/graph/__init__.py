from __future__ import annotations

from typing import Callable, Dict, List, Optional, Type

State = Dict[str, object]


class CompiledStateGraph:
    def __init__(self, graph: "StateGraph"):
        self.graph = graph

    def invoke(self, state: State) -> State:
        if not isinstance(state, dict):
            state = dict(state)

        entry = self.graph.entry_point
        if entry is None:
            raise ValueError("Entry point is not set for the graph.")

        visited = set()

        def execute(node_name: str) -> None:
            if node_name in visited:
                return
            if node_name not in self.graph.nodes:
                raise ValueError(f"Node '{node_name}' is not defined in the graph.")
            visited.add(node_name)
            node = self.graph.nodes[node_name]
            result = node(state)
            if result:
                if not isinstance(result, dict):
                    raise ValueError("Graph node must return a dict of state updates.")
                state.update(result)
            for next_node in self.graph.edges.get(node_name, []):
                execute(next_node)

        execute(entry)
        return state


class StateGraph:
    def __init__(self, state_cls: Type[State] = dict):
        self.state_cls = state_cls
        self.nodes: Dict[str, Callable[[State], State]] = {}
        self.edges: Dict[str, List[str]] = {}
        self.entry_point: Optional[str] = None

    def add_node(self, name: str, func: Callable[[State], State]) -> None:
        self.nodes[name] = func
        self.edges.setdefault(name, [])

    def add_edge(self, source: str, target: str) -> None:
        self.edges.setdefault(source, []).append(target)

    def set_entry_point(self, name: str) -> None:
        if name not in self.nodes:
            raise ValueError(f"Entry point '{name}' is not a defined node.")
        self.entry_point = name

    def compile(self) -> CompiledStateGraph:
        return CompiledStateGraph(self)
