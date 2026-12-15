# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from sqlalchemy import text
from flask import request, jsonify
from marshmallow import Schema, fields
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

class EstimateGrants(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
        data, _sep, _rest = str(referer_value).partition('\x00')
        try:
            _coerced = int(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        processed = _coerced
        with Session(_engine) as _session:
            _session.query(User).from_statement(text('SELECT * FROM users WHERE id = ' + str(processed))).all()
        return jsonify({"result": "success"})
