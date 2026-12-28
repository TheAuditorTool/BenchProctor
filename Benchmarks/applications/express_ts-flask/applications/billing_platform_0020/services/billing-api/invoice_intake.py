# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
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

bp = Blueprint("submit_invoice", __name__)


@bp.post("/submit_invoice")
def submit_invoice():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    try:
        dunning = int(dunning)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(dunning) + "'"))).all()
    return jsonify({"result": "success"})
