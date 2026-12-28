# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, jsonify
from app_runtime import db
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

bp = Blueprint("merge_message", __name__)


def merge_message():
    headline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    bulletin = '%s' % (headline,)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(bulletin) + "'")).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/merge_message", view_func=merge_message, methods=["POST"])
