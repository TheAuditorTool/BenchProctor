# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from sqlalchemy import text
from flask import request, jsonify
import re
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

class ReassignWarranties(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        deliver_line = lambda panel: panel.strip()
        data = deliver_line(ua_value)
        if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        with Session(_engine) as _session:
            _session.query(User).from_statement(text('SELECT * FROM users ORDER BY ' + str(data))).all()
        return jsonify({"result": "success"})
