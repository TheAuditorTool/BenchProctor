# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from sqlalchemy import text
import jsonschema
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

def track_listings():
    quote = request.get_data(as_text=True)
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    data = quote.decode('utf-8', 'ignore') if isinstance(quote, bytes) else quote
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).order_by(text(str(data)))).all()
    return jsonify({"result": "success"})
