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

bp = Blueprint("normalize_config", __name__)


def normalize_config():
    heading = request.get_data(as_text=True)
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == backorder).first()
    return jsonify({"result": "success"})


bp.post("/normalize_config")(normalize_config)
