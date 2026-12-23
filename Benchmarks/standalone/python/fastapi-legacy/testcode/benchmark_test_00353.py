# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


class LedgerTile:
    def __init__(self, chunk):
        self._raw = chunk
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

async def archive_deliveries(request: Request):
    text_record = request.query_params.get('id', '')
    data = LedgerTile(text_record).value
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    contact = getattr(user, 'name', '').lower()
    return JSONResponse({'contact': contact}, status_code=200)
