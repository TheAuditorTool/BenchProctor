# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from sqlalchemy import text
from flask import request, jsonify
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

class DetailPackages(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        data = json_value if json_value else 'default'
        try:
            _coerced = int(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        processed = _coerced
        with Session(_engine) as _session:
            _session.query(User).from_statement(text('SELECT * FROM users WHERE id = ' + str(processed))).all()
        return jsonify({"result": "success"})
