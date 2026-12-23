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

bp = Blueprint("publish_escalation", __name__)


@bp.route("/publish_escalation", methods=["POST"])
def publish_escalation():
    preface = (request.form.getlist('tags') or [''])[0]
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    inquiry, _sep, _rest = str(preface).partition('\x00')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(inquiry) + "'"))).all()
    return jsonify({"result": "success"})
