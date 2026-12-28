# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from sqlalchemy import text
import re
from flask import request, jsonify
import jsonschema
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

class AssignPayments(MethodView):
    def post(self):
        chunk = request.get_data(as_text=True)
        clause_unit = {'value': chunk}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(clause_unit)
        chunk = clause_unit['value']
        data = '{}'.format(chunk)
        if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with Session(_engine) as _session:
            _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
        return jsonify({"result": "success"})
