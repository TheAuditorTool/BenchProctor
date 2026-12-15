# SPDX-License-Identifier: Apache-2.0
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

bp = Blueprint("load_checkpoint", __name__)


def load_checkpoint():
    phrase = request.get_data(as_text=True)
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    addendum = phrase.decode('utf-8', 'ignore') if isinstance(phrase, bytes) else phrase
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM "' + str(addendum).replace('"', '""') + '"')).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/load_checkpoint", view_func=load_checkpoint, methods=["POST"])
