# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
import re
from fastapi.responses import JSONResponse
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


@router.post("/unlock")
async def unlock_contacts(request: Request):
    snapshot = ((await request.form()).getlist('tags') or [''])[0]
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    def normalize(value):
        return value.strip()
    data = normalize(snapshot)
    requested = request.query_params.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
    return {"updated": True, "locale": requested}
