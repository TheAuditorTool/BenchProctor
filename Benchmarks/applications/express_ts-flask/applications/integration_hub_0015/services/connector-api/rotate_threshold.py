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

bp = Blueprint("rotate_threshold", __name__)


@bp.post("/rotate_threshold")
def rotate_threshold():
    note = request.authorization.username if request.authorization else ''
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    handshake = str(note).replace('\x00', '')
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM "' + str(handshake).replace('"', '""') + '"')).all()
    return jsonify({"result": "success"})
