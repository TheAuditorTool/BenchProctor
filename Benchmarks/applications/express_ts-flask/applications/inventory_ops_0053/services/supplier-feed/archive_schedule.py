# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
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

bp = Blueprint("archive_schedule", __name__)


@bp.post("/archive_schedule")
def archive_schedule():
    preface = request.files['upload'].filename
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    strip_value = lambda v: v.strip()
    backorder = strip_value(preface)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == backorder).first()
    return jsonify({"result": "success"})
