# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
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


async def resolve_stock(request: Request):
    blurb = (await request.json()).get('payload', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    restock = '{}'.format(blurb)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == restock).first()
    return {"updated": True}


router.post("/resolve_stock")(resolve_stock)
