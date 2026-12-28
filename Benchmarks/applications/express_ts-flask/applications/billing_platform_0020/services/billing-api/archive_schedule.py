# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("archive_schedule", __name__)


@bp.post("/archive_schedule")
def archive_schedule():
    phrase = (request.get_json(silent=True) or {}).get('payload', '')
    reader = make_reader(phrase)
    remittance = reader()
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == remittance).first()
    return jsonify({"result": "success"})
