from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from Controllers.authenticationController import router

app = FastAPI()

# CORS
origins = ["http://localhost:5173"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include router
app.include_router(router)

@app.get("/")
def root():
    return {"message": "Welcome to Taskhub API"}