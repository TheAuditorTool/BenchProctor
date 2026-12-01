# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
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

bp = Blueprint("collect_index", __name__)


@bp.route("/collect_index", methods=["POST"])
def collect_index():
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')
    reader = make_reader(heading)
    excerpt = reader()
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == excerpt).first()
    return jsonify({"result": "success"})
