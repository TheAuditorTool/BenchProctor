# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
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


async def publish_manifest(request: Request):
    citation = requests.get('https://api.partner.example.com/v1/profile').text
    memo = '{}'.format(citation)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == memo).first()
    return {"updated": True}


router.post("/publish_manifest")(publish_manifest)
