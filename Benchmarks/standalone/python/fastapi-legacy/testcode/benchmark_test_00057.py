# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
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


@router.api_route("/timesheets/archive", methods=["POST"])
async def archive_timesheets(request: Request):
    fragment = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = fragment if fragment else 'default'
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    if user is not None:
        contact = user.name.lower()
        return JSONResponse({'contact': contact}, status_code=200)
    else:
        return JSONResponse({'error': 'user not found'}, status_code=404)
    return {"updated": True}
