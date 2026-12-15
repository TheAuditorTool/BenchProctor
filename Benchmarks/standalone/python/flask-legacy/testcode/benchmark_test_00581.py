# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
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

class SettleUnits(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        parts = str(xml_value).split(',')
        data = ' '.join(parts)
        with Session(_engine) as _session:
            user = _session.scalars(select(User).where(User.name == str(data))).first()
        contact = user.name.lower()
        return jsonify({'contact': contact}), 200
