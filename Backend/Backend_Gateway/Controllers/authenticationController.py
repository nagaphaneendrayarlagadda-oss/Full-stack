from fastapi import APIRouter, Header
import httpx
from Models.schemas import SigninSchema

router = APIRouter(prefix="/authservice")

SPRING_URL = "http://localhost:8065/"


# SIGNIN
@router.post("/signin")
async def signin(U: SigninSchema):

    async with httpx.AsyncClient() as client:

        response = await client.post(
            SPRING_URL + "user/signin",
            json=U.model_dump()
        )

        return response.json()


# GET ALL USERS
@router.get("/getallusers/{PAGE}/{SIZE}")
async def getAllUsers(PAGE: int, SIZE: int, Token: str = Header(...)):

    async with httpx.AsyncClient() as client:

        response = await client.get(
            SPRING_URL + f"user/getallusers/{PAGE}/{SIZE}",
            headers={"Token": Token}
        )

        return response.json()


# USER INFO
@router.get("/uinfo")
async def get_user_info(token: str = Header(...)):

    async with httpx.AsyncClient() as client:

        response = await client.get(
            SPRING_URL + "user/uinfo",
            headers={"Token": token}
        )

        return response.json()


# USER PROFILE
@router.get("/profile")
async def getProfile(token: str = Header(...)):

    async with httpx.AsyncClient() as client:

        response = await client.get(
            SPRING_URL + "user/profile",
            headers={"Token": token}
        )

        return response.json()


# TASK MANAGER
@router.get("/taskmanager")
async def taskmanager(token: str = Header(...)):

    async with httpx.AsyncClient() as client:

        response = await client.get(
            SPRING_URL + "user/taskmanager",
            headers={"Token": token}
        )

        return response.json()
