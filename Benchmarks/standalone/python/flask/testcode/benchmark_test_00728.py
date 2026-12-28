# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from sqlalchemy import text
from flask import request, jsonify
import jsonschema
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

class ResumeBenefits(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        data = raw_body.decode('utf-8', 'ignore') if isinstance(raw_body, bytes) else raw_body
        with Session(_engine) as _session:
            _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
        return jsonify({"result": "success"})
