# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


class UserInput(BaseModel):
    payload: str = ''
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


@router.post("/archive")
async def archive_collections(request: Request, req: UserInput):
    json_value = req.payload
    data = str(json_value).replace('\x00', '')
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    contact = getattr(user, 'name', '').lower()
    return JSONResponse({'contact': contact}, status_code=200)
