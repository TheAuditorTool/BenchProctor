# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, request, jsonify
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

bp = Blueprint("reconcile_snapshot", __name__)


@bp.route("/reconcile_snapshot", methods=["POST"])
def reconcile_snapshot():
    subtitle = (request.get_json(silent=True) or {}).get('payload', '')
    persona = subtitle if subtitle else 'default'
    try:
        _coerced = int(persona)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    handshake = _coerced
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users WHERE id = ' + str(handshake))).all()
    return jsonify({"result": "success"})
