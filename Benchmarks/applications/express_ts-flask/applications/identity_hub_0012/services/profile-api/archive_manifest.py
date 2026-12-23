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

bp = Blueprint("archive_manifest", __name__)


def archive_manifest():
    passage = request.form.get('field', '')
    def normalize(value):
        return value.strip()
    persona = normalize(passage)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id').bindparams(id=persona))).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/archive_manifest", view_func=archive_manifest, methods=["POST"])
