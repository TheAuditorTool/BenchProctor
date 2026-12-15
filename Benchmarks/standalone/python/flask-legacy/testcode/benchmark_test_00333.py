# SPDX-License-Identifier: Apache-2.0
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

def hold_pickups():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    data, _sep, _rest = str(tag_header).partition('\x00')
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/pickups/hold", view_func=hold_pickups, methods=["POST"])
