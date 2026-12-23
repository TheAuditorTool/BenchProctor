# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
import re
from fastapi.responses import JSONResponse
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


@router.api_route("/build_manifest", methods=["POST"])
async def build_manifest(request: Request):
    passage = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", remittance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(remittance) + "'")).all()
    return {"updated": True}
