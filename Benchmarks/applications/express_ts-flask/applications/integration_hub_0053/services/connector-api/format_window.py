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

bp = Blueprint("format_window", __name__)


@bp.route("/format_window", methods=["POST"])
def format_window():
    wording = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('"' + str(wording).replace('"', '""') + '" IS NOT NULL'))).all()
    return jsonify({"result": "success"})
