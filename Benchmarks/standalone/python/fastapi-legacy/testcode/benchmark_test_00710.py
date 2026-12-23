# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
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


async def tally_programs(request: Request):
    draft = (await request.body()).decode('utf-8')
    def assemble_row(draft_line):
        return draft_line.strip()
    data = assemble_row(draft)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id').bindparams(id=data))).all()
    return {"updated": True}


router.add_api_route("/programs/tally", tally_programs, methods=["POST"])
