# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from sqlalchemy import text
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


@router.post("/normalize_case")
async def normalize_case(request: Request):
    with open('/tmp/data', 'r') as fh:
        quotation = fh.read()
    grievance = json.loads(quotation).get('value', '')
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(grievance) + "'")).all()
    return {"updated": True}
