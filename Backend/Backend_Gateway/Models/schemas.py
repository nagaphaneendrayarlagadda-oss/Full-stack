from pydantic import BaseModel

class SignupSchema(BaseModel):
    username: str
    email: str
    password: str


class SigninSchema(BaseModel):
    email: str
    password: str