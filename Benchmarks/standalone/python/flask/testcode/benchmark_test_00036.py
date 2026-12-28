# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import io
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

class SummarizeAllocations(MethodView):
    def post(self):
        element = request.authorization.username if request.authorization else ''
        _request_doc = {'value': element}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        element = _request_doc['value']
        column_record = io.StringIO()
        column_record.write(str(element))
        data = column_record.getvalue()
        with Session(_engine) as _session:
            user = _session.scalars(select(User).where(User.name == str(data))).first()
        contact = getattr(user, 'name', '').lower()
        return jsonify({'contact': contact}), 200
