# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from sqlalchemy import text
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

async def resume_contracts(request: Request):
    element = request.headers.get('accept', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    compose_piece = lambda text_part: text_part.strip()
    data = compose_piece(element)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
    return {"updated": True}
