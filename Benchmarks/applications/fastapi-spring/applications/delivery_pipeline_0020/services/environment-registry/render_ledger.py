# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


async def render_ledger(request: Request):
    summary = request.headers.get('referer', '')
    reader = make_reader(summary)
    notice = reader()
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == notice).first()
    return {"updated": True}


router.post("/render_ledger")(render_ledger)
