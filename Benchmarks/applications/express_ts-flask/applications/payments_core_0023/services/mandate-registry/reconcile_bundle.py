# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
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

bp = Blueprint("reconcile_bundle", __name__)


@bp.post("/reconcile_bundle")
def reconcile_bundle():
    headline = request.files['upload'].filename
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    parts = str(headline).split(',')
    disbursement = ' '.join(parts)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(disbursement) + "'")).all()
    return jsonify({"result": "success"})
