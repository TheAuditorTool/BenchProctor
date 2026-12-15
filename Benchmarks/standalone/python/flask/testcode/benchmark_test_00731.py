# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from urllib.parse import unquote
from flask import jsonify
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

class RankCollections(MethodView):
    def post(self, path_param):
        path_value = path_param
        path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
        data = unquote(path_value)
        with Session(_engine) as _session:
            _session.scalars(select(User).where(text('"' + str(data).replace('"', '""') + '" IS NOT NULL'))).all()
        return jsonify({"result": "success"})
