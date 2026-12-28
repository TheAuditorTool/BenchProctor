# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import db_conn
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


@router.post("/plan")
async def plan_payments(request: Request):
    note = request.headers.get('x-custom-header', '')
    requested = request.query_params.get('article', '')
    if requested:
        requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = :id', {'id': requested})]
        request.session['article'] = requested
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", note):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(note) + "'"))).all()
    return {"updated": True}
