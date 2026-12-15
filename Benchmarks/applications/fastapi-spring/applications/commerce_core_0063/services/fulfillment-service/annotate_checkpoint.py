# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from app_runtime import db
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


async def annotate_checkpoint(request: Request):
    snippet = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    voucher = ' '.join(str(snippet).split())
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users WHERE id = :id').bindparams(id=voucher)).all()
    return {"updated": True}


router.post("/annotate_checkpoint")(annotate_checkpoint)
