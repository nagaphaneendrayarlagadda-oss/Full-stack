from fastapi import FastAPI

app = FastAPI()

@app.get("/greet/{name}")
def read_root(name: str):
    return {"message": "Hello " + name}