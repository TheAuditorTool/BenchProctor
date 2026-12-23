# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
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

class CreateProjects(MethodView):
    def post(self):
        passage = request.files['upload'].filename
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        if passage:
            data = passage
        else:
            data = ''
        with Session(_engine) as _session:
            _session.scalars(select(User).where(text('id = :id')), {'id': data}).all()
        return jsonify({"result": "success"})
