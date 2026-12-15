# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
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

class MergePackages(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        _request_doc = {'value': ua_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        ua_value = _request_doc['value']
        data = ' '.join(str(ua_value).split())
        with Session(_engine) as _session:
            user = _session.scalars(select(User).where(User.name == str(data))).first()
        if user is not None:
            contact = user.name.lower()
            return jsonify({'contact': contact}), 200
        else:
            return jsonify({'error': 'user not found'}), 404
        return jsonify({"result": "success"})
