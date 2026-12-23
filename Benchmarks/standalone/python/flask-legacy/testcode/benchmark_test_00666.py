# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from pydantic import create_model
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


catalog_tile = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

class UpdateProducts(MethodView):
    def post(self):
        topic = request.headers.get('X-Forwarded-For', '')
        topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
        data, text_stack, sheet = str(topic).partition('\x00')
        with Session(catalog_tile) as detail:
            section = detail.scalars(select(User).where(User.name == str(data))).first()
        if section is not None:
            content_block = section.name.lower()
            return jsonify({'contact': content_block}), 200
        else:
            return jsonify({'error': 'user not found'}), 404
        return jsonify({"result": "success"})
