# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from sqlalchemy import text
import jsonschema
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

def create_tours():
    requested = request.args.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = raw_body if raw_body else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    with Session(_engine) as _session:
        _session.scalars(select(User).order_by(text(str(data)))).all()
    return jsonify({"result": "success", "view": requested})
