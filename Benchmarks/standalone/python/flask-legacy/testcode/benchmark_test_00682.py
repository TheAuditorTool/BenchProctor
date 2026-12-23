# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from sqlalchemy import text
from pydantic import create_model
from app_runtime import db_conn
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

class HoldDrivers(MethodView):
    def post(self):
        card = request.headers.get('X-Forwarded-Host', '')
        card = create_model('_RequestModel', value=(str | None, None))(value=card).value
        if card:
            data = card
        else:
            data = ''
        requested = request.args.get('related', '')
        if requested:
            requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = ?', (requested,))]
        with Session(_engine) as _session:
            _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
        return jsonify({"result": "success", "related": requested})
