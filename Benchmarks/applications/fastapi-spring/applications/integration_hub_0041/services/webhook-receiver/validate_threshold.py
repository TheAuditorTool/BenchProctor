# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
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


async def validate_threshold(request: Request):
    synopsis = (await request.body()).decode('utf-8')
    if synopsis:
        handshake = synopsis
    else:
        handshake = ''
    try:
        _coerced = int(handshake)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    note = _coerced
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = ' + str(note)))).all()
    return {"updated": True}


router.post("/validate_threshold")(validate_threshold)
