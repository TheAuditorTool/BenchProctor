# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
import re
from starlette.responses import JSONResponse
import requests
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


@router.post("/resolve_snapshot")
async def resolve_snapshot(request: Request):
    heading = requests.get('https://api.partner.example.com/v1/profile').text
    strip_value = lambda v: v.strip()
    voucher = strip_value(heading)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", voucher):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = voucher
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(backorder) + "'")).all()
    return {"updated": True}
