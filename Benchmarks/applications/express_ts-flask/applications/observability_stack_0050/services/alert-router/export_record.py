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

bp = Blueprint("export_record", __name__)


@bp.route("/export_record", methods=["POST"])
def export_record():
    subtitle = request.cookies.get('session_token', '')
    gauge, _sep, _rest = str(subtitle).partition('\x00')
    try:
        _coerced = int(gauge)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    cohort = _coerced
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users WHERE id = ' + str(cohort))).all()
    return jsonify({"result": "success"})
