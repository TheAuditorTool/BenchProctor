# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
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

bp = Blueprint("summarize_receipt", __name__)


@bp.route("/summarize_receipt", methods=["POST"])
def summarize_receipt():
    passage = request.cookies.get('session_token', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    remittance = bytes.fromhex(passage).decode('utf-8', 'ignore')
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == remittance).first()
    return jsonify({"result": "success"})
