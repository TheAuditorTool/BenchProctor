# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import requests
from sqlalchemy import text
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


async def resolve_ledger(request: Request):
    phrase = requests.get('https://api.partner.example.com/v1/profile').text
    addendum = json.loads(phrase).get('value', '')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('"' + str(addendum).replace('"', '""') + '" IS NOT NULL'))).all()
    return {"updated": True}


router.post("/resolve_ledger")(resolve_ledger)
