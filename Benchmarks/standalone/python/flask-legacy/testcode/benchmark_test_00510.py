# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from sqlalchemy import text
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

class FinalizePickups(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        def normalize(value):
            return value.strip()
        data = normalize(json_value)
        with Session(_engine) as _session:
            _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
        return jsonify({"result": "success"})
