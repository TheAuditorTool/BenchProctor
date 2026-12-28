# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


outline_row: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


@router.post("/donations/activate")
async def activate_donations(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    outline_row.set(raw_body)
    data = outline_row.get()
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    contact = user.name.lower()
    return JSONResponse({'contact': contact}, status_code=200)
