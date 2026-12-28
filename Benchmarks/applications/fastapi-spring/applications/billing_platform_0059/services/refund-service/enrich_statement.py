# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


async def enrich_statement(request: Request):
    wording = (request.headers.getlist('x-tag') or [''])[0]
    parts = str(wording).split(',')
    remittance = ' '.join(parts)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM "' + str(remittance).replace('"', '""') + '"')).all()
    return {"updated": True}


router.add_api_route("/enrich_statement", enrich_statement, methods=["POST"])
