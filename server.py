from fastmcp import FastMCP

mcp = FastMCP(
    name="Volcano test server",
    version="1.1.0"
)

@mcp.tool()
def add(a: int, b: int) -> int:
    """Adds two numbers and returns their sum."""
    return a + b

@mcp.tool()
def greet(name: str) -> str:
    """Greets a user by name."""
    return f"Hello, {name}!"

if __name__=="__main__":
    mcp.run(transport="sse", host="127.0.0.1", port=3001)
# Code did not work with transport="http" but works with transport="sse"
