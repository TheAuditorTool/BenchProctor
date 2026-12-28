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

bp = Blueprint("format_profile", __name__)


def format_profile():
    citation = request.form.get('field', '')
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    dunning = ','.join(parts)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(dunning) + "'")).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/format_profile", view_func=format_profile, methods=["POST"])
