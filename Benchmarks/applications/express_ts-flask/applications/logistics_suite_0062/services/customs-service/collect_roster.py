# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import db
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

bp = Blueprint("collect_roster", __name__)


def collect_roster():
    tagline = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    try:
        _coerced = int(tagline)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    consignment = _coerced
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = ' + str(consignment)))).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/collect_roster", view_func=collect_roster, methods=["POST"])
