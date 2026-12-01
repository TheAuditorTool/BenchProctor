# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import requests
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

bp = Blueprint("archive_digest", __name__)


@bp.route("/archive_digest", methods=["POST"])
def archive_digest():
    snippet = requests.get('https://api.partner.example.com/v1/profile').text
    strip_value = lambda v: v.strip()
    arrears = strip_value(snippet)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == arrears).first()
    return jsonify({"result": "success"})
