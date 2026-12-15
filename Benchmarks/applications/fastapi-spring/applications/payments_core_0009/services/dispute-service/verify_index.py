# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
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


async def verify_index(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        headline = fh.read()
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(headline) + "'"))).all()
    return {"updated": True}


router.add_api_route("/verify_index", verify_index, methods=["POST"])
