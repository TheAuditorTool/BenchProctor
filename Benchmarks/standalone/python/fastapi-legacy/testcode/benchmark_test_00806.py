# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


@router.post("/resume")
async def resume_tours(request: Request):
    note = request.headers.get('referer', '')
    def normalize(value):
        return value.strip()
    data = normalize(note)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == data).first()
    return {"updated": True}
