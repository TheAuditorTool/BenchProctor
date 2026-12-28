# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from sqlalchemy import text
import jsonschema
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

async def reopen_portfolios(request: Request):
    topic = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    strip_leaf = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(strip_leaf)
    topic = strip_leaf['value']
    data, _sep, _rest = str(topic).partition('\x00')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id').bindparams(id=data))).all()
    return {"updated": True}
