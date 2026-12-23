# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from sqlalchemy import text
from flask import jsonify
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

class ApproveTimesheets(MethodView):
    def post(self, path_param):
        passage = path_param
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        data = '{}'.format(passage)
        with Session(_engine) as _session:
            _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
        return jsonify({"result": "success"})
