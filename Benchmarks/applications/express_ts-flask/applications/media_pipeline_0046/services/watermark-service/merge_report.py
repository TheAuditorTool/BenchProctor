# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, jsonify
from marshmallow import Schema, fields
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

bp = Blueprint("merge_report", __name__)


def merge_report(path_param):
    remark = path_param
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    montage = str(remark).replace('\x00', '')
    try:
        montage = int(montage)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(montage) + "'")).all()
    return jsonify({"result": "success"})


bp.post("/merge_report/<path:path_param>")(merge_report)
