# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from sqlalchemy import text
from marshmallow import Schema, fields
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("prune_window", __name__)


@bp.post("/prune_window")
def prune_window():
    subtitle = request.headers.get('Referer', '')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    reader = make_reader(subtitle)
    persona = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return jsonify({'error': 'forbidden'}), 400
    excerpt = persona
    with Session(_engine) as _session:
        _session.scalars(select(User).order_by(text(str(excerpt)))).all()
    return jsonify({"result": "success"})
