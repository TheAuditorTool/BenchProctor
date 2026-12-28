# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from urllib.parse import unquote
from flask import request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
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

class PinTenants(MethodView):
    def post(self):
        paragraph = request.args.get('id', '')
        paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
        data = unquote(paragraph)
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with Session(_engine) as _session:
            _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
        return jsonify({"result": "success"})
