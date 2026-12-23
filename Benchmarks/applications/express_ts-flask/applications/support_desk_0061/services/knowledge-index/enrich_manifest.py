# SPDX-License-Identifier: Apache-2.0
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

bp = Blueprint("enrich_manifest", __name__)


@bp.route("/enrich_manifest", methods=["POST"])
def enrich_manifest():
    preface = request.headers.get('Accept', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    inquiry, _sep, _rest = str(preface).partition('\x00')
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == inquiry).first()
    return jsonify({"result": "success"})
