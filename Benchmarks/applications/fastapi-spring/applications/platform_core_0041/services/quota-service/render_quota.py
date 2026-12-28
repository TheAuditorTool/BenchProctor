# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


async def render_quota(request: Request):
    passage = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('"' + str(persona).replace('"', '""') + '" IS NOT NULL'))).all()
    return {"updated": True}


router.add_api_route("/render_quota", render_quota, methods=["POST"])
