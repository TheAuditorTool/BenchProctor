# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

def unlock_kits():
    referer_value = request.headers.get('Referer', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    if referer_value:
        data = referer_value
    else:
        data = ''
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == data).first()
    return jsonify({"result": "success"})
