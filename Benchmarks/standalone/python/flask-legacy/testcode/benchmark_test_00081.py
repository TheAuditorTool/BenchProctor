# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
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

def batch_installments():
    notice = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data, _sep, _rest = str(notice).partition('\x00')
    try:
        data = int(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
    return jsonify({"result": "success"})
