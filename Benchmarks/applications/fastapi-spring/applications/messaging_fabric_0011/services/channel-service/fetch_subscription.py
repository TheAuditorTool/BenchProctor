# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
import os
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


async def fetch_subscription(request: Request):
    headline = os.environ.get('MESSAGING_INPUT_0011', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(headline)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users WHERE id = :id').bindparams(id=bulletin)).all()
    return {"updated": True}


router.post("/fetch_subscription")(fetch_subscription)
