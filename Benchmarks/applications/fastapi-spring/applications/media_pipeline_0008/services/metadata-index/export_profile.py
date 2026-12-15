# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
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


@router.post("/export_profile")
async def export_profile(request: Request):
    note = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id')), {'id': montage}).all()
    return {"updated": True}
