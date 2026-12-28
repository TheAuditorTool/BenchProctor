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

bp = Blueprint("reconcile_delivery", __name__)


def reconcile_delivery():
    headline = (request.headers.getlist('X-Tag') or [''])[0]
    parts = str(headline).split(',')
    bulletin = ' '.join(parts)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == bulletin).first()
    return jsonify({"result": "success"})


bp.add_url_rule("/reconcile_delivery", view_func=reconcile_delivery, methods=["POST"])
