# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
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

bp = Blueprint("collect_batch", __name__)


def collect_batch():
    with open('/etc/app/config.json', 'r') as fh:
        citation = fh.read()
    dunning = ' '.join(str(citation).split())
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id').bindparams(id=dunning))).all()
    return jsonify({"result": "success"})


bp.post("/collect_batch")(collect_batch)
