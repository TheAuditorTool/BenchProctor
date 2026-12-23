# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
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


async def track_locations(request: Request):
    field = (await request.body()).decode('utf-8')
    def tidy_strip(slot_entry):
        return slot_entry.strip()
    data = tidy_strip(field)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
    return {"updated": True}


router.add_api_route("/locations/track", track_locations, methods=["POST"])
