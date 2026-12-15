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

bp = Blueprint("summarize_ledger", __name__)


def summarize_ledger():
    tagline = (request.form.getlist('tags') or [''])[0]
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    inquiry = ' '.join(str(tagline).split())
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == inquiry).first()
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_ledger", view_func=summarize_ledger, methods=["POST"])
