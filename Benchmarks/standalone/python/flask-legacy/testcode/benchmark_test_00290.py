# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from pydantic import create_model
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("approve_partners", __name__)


@bp.post("/partners/approve")
def approve_partners():
    remark = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data, _sep, _rest = str(remark).partition('\x00')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
    return jsonify({"result": "success"})
