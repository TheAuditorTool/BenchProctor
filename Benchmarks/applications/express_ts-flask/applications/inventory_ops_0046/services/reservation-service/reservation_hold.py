# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, request, jsonify
from pydantic import create_model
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

bp = Blueprint("hold_reservation", __name__)


def hold_reservation():
    headline = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(headline) + "'")).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/hold_reservation", view_func=hold_reservation, methods=["POST"])
