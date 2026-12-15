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

bp = Blueprint("render_batch", __name__)


def render_batch():
    note = request.authorization.username if request.authorization else ''
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    montage = note if note else 'default'
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM "' + str(montage).replace('"', '""') + '"')).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/render_batch", view_func=render_batch, methods=["POST"])
