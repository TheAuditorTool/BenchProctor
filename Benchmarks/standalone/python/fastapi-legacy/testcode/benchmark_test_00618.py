# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model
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

async def finalize_promotions(request: Request):
    section = ((await request.form()).getlist('tags') or [''])[0]
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    strip_value = lambda v: v.strip()
    data = strip_value(section)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == data).first()
    return {"updated": True}
