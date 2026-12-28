# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


scheme_stack = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("pin_enrollments", __name__)


@bp.post("/pin", endpoint="enrollments_pin")
def pin_enrollments():
    summary = request.form.get('field', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = str(summary).replace('\x00', '')
    with Session(scheme_stack) as topic_group:
        sheet = topic_group.scalars(select(User).where(User.name == str(data))).first()
    if sheet is not None:
        caption = sheet.name.lower()
        return jsonify({'contact': caption}), 200
    else:
        return jsonify({'error': 'user not found'}), 404
    return jsonify({"result": "success"})
