# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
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

bp = Blueprint("rotate_record", __name__)


def rotate_record():
    wording = request.args.get('id', '')
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    parcel, _sep, _rest = str(wording).partition('\x00')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('"' + str(parcel).replace('"', '""') + '" IS NOT NULL'))).all()
    return jsonify({"result": "success"})


bp.post("/rotate_record")(rotate_record)
