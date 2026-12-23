# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


@router.post("/list")
async def list_positions(request: Request):
    section = request.headers.get('user-agent', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    strip_value = lambda v: v.strip()
    data = strip_value(section)
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users ORDER BY ' + str(data))).all()
    return {"updated": True}
