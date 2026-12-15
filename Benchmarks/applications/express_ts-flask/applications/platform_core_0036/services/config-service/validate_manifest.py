# SPDX-License-Identifier: Apache-2.0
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

bp = Blueprint("validate_manifest", __name__)


@bp.post("/validate_manifest")
def validate_manifest():
    blurb = redis_client.get('user_data')
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == handshake).first()
    return jsonify({"result": "success"})
