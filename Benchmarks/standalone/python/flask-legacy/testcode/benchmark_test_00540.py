# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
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

class PlanInspections(MethodView):
    def post(self):
        basic_user = request.authorization.username if request.authorization else ''
        _request_doc = {'value': basic_user}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        basic_user = _request_doc['value']
        pending = list(str(basic_user).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        with Session(_engine) as _session:
            user = _session.scalars(select(User).where(User.name == str(data))).first()
        if user is not None:
            contact = user.name.lower()
            return jsonify({'contact': contact}), 200
        else:
            return jsonify({'error': 'user not found'}), 404
        return jsonify({"result": "success"})
