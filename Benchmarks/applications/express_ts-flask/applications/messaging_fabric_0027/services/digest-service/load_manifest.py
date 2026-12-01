# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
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

bp = Blueprint("load_manifest", __name__)


@bp.route("/load_manifest/<path_param>", methods=["POST"])
def load_manifest(path_param):
    memo = path_param
    strip_value = lambda v: v.strip()
    bulletin = strip_value(memo)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == bulletin).first()
    return jsonify({"result": "success"})
