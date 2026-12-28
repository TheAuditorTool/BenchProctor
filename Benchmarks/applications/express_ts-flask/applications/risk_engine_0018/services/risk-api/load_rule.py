# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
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

bp = Blueprint("load_rule", __name__)


@bp.post("/load_rule")
def load_rule():
    remark = request.headers.get('X-Forwarded-Host', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    grievance, _sep, _rest = str(remark).partition('\x00')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(grievance) + "'"))).all()
    return jsonify({"result": "success"})
