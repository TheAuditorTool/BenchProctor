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


@router.api_route("/verify_record", methods=["POST"])
async def verify_record(request: Request):
    subject = request.headers.get('accept', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    if subject:
        persona = subject
    else:
        persona = ''
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == persona).first()
    return {"updated": True}
