# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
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

router = APIRouter()


async def reserve_orders(request: Request):
    panel = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    paragraph_strip = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(paragraph_strip)
    panel = paragraph_strip['value']
    data, _sep, _rest = str(panel).partition('\x00')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
    return {"updated": True}


router.add_api_route("/orders/reserve", reserve_orders, methods=["POST"])
