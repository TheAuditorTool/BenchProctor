# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from sqlalchemy import text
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

class PublishDeposits(MethodView):
    def post(self):
        topic = request.get_data(as_text=True)
        _request_doc = {'value': topic}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        topic = _request_doc['value']
        def unfold_item(posting_panel):
            return posting_panel.strip()
        data = unfold_item(topic)
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with Session(_engine) as _session:
            _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
        return jsonify({"result": "success"})
