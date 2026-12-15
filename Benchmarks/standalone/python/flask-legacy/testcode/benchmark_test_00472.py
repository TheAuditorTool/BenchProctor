# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model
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

def batch_quotes():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    data = str(tag_header)[:1048576]
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    if user is None:
        return jsonify({'error': 'user not found'}), 404
    contact = user.name.lower()
    return jsonify({'contact': contact}), 200


def init_app(app):
    app.add_url_rule("/quotes/batch", view_func=batch_quotes, methods=["POST"])
