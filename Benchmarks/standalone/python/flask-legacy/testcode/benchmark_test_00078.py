# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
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

bp = Blueprint("reschedule_patients", __name__)


@bp.post("/patients/reschedule")
def reschedule_patients():
    column = request.headers.get('Accept', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data, _sep, _rest = str(column).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    with Session(_engine) as _session:
        _session.scalars(select(User).order_by(text(str(data)))).all()
    return jsonify({"result": "success"})
