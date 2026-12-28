# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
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


@router.post("/schedule")
async def schedule_inspections(request: Request):
    panel = (await request.body()).decode('utf-8')
    data = '{}'.format(panel)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM "' + str(data).replace('"', '""') + '"')).all()
    return {"updated": True}
