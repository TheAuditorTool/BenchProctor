# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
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

bp = Blueprint("validate_decision", __name__)


@bp.route("/validate_decision", methods=["POST"])
def validate_decision():
    tagline = request.authorization.username if request.authorization else ''
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    def normalize(value):
        return value.strip()
    grievance = normalize(tagline)
    try:
        grievance = int(grievance)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(grievance) + "'"))).all()
    return jsonify({"result": "success"})
