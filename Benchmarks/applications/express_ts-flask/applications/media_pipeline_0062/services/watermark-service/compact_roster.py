# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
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

bp = Blueprint("compact_roster", __name__)


@bp.route("/compact_roster", methods=["POST"])
def compact_roster():
    passage = request.headers.get('X-Forwarded-Host', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    rendition, _sep, _rest = str(passage).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(rendition)):
        return jsonify({'error': 'forbidden'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).order_by(text(str(rendition)))).all()
    return jsonify({"result": "success"})
