# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
import re
from fastapi.responses import JSONResponse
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


async def build_summary(request: Request):
    subtitle = getattr((await request.form()).get('upload'), 'filename', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", subtitle):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(subtitle) + "'")).all()
    return {"updated": True}


router.add_api_route("/build_summary", build_summary, methods=["POST"])
