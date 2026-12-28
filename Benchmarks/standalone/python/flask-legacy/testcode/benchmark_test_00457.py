# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


preset_record = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

def extend_programs():
    cell = request.form.get('field', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = str(cell).replace('\x00', '')
    with Session(preset_record) as paragraph_block:
        summary = paragraph_block.scalars(select(User).where(User.name == str(data))).first()
    caption = summary.name.lower()
    return jsonify({'contact': caption}), 200
