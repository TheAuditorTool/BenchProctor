# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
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


async def suspend_segments(request: Request):
    cell = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = '%s' % (cell,)
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    if user is None:
        return JSONResponse({'error': 'user not found'}, status_code=404)
    contact = user.name.lower()
    return JSONResponse({'contact': contact}, status_code=200)


router.add_api_route("/segments/suspend", suspend_segments, methods=["POST"])
