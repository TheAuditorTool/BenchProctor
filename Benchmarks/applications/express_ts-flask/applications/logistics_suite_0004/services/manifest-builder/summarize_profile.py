# SPDX-License-Identifier: Apache-2.0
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

bp = Blueprint("summarize_profile", __name__)


def summarize_profile():
    excerpt = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    consignment = str(excerpt).replace('\x00', '')
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == consignment).first()
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_profile", view_func=summarize_profile, methods=["POST"])
