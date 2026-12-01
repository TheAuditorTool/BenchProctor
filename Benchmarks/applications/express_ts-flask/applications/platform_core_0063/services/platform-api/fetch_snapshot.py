# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, jsonify
from app_runtime import redis_client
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

bp = Blueprint("fetch_snapshot", __name__)


@bp.route("/fetch_snapshot", methods=["POST"])
def fetch_snapshot():
    subtitle = redis_client.get('user_data')
    def normalize(value):
        return value.strip()
    persona = normalize(subtitle)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(persona) + "'")).all()
    return jsonify({"result": "success"})
