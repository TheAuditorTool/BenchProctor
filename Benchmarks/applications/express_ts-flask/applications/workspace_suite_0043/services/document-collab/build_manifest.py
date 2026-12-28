# SPDX-License-Identifier: Apache-2.0
import base64
from sqlalchemy import text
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

bp = Blueprint("build_manifest", __name__)


def build_manifest():
    note = request.get_data(as_text=True)
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    footnote = base64.b64decode(note).decode('utf-8', 'ignore')
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM "' + str(footnote).replace('"', '""') + '"')).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/build_manifest", view_func=build_manifest, methods=["POST"])
