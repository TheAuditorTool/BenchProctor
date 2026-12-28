# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import request, jsonify
from pydantic import create_model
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

def reconcile_ratings():
    notice = request.headers.get('Accept', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    unfold_batch = lambda tile_column: tile_column.strip()
    data = unfold_batch(notice)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/ratings/reconcile", view_func=reconcile_ratings, methods=["POST"])
