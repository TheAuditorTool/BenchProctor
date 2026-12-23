# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from pydantic import create_model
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


@router.api_route("/compact_manifest", methods=["POST"])
async def compact_manifest(request: Request):
    headline = request.cookies.get('session_token', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    tagline = str(headline).replace('\x00', '')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id').bindparams(id=tagline))).all()
    return {"updated": True}
