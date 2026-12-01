# SPDX-License-Identifier: Apache-2.0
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

bp = Blueprint("reconcile_ledger", __name__)


@bp.route("/reconcile_ledger", methods=["POST"])
def reconcile_ledger():
    caption = request.headers.get('Referer', '')
    def normalize(value):
        return value.strip()
    bulletin = normalize(caption)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == bulletin).first()
    return jsonify({"result": "success"})
