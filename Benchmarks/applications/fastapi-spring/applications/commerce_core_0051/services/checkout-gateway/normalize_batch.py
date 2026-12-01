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


@router.post("/normalize_batch")
async def normalize_batch(request: Request):
    with open('/tmp/data', 'r') as fh:
        summary = fh.read()
    reader = make_reader(summary)
    voucher = reader()
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == voucher).first()
    return {"updated": True}
