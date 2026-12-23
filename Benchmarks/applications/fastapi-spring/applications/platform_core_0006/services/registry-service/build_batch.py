# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from sqlalchemy import text
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


@router.post("/build_batch")
async def build_batch(request: Request):
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    handshake = json.loads(transcript).get('value', '')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(handshake) + "'"))).all()
    return {"updated": True}
