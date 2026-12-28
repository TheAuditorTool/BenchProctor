# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from sqlalchemy import text
import re
from flask import request, jsonify
from marshmallow import Schema, fields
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

class SplitPickups(MethodView):
    def post(self):
        chunk = (request.form.getlist('tags') or [''])[0]
        chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
        def normalize(value):
            return value.strip()
        data = normalize(chunk)
        requested = request.args.get('locale', 'en_US')
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        try:
            data = int(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        with Session(_engine) as _session:
            _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
        return jsonify({"result": "success", "locale": requested})
