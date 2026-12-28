# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from sqlalchemy import text
import jsonschema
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

bp = Blueprint("settle_customers", __name__)


@bp.post("/settle", endpoint="customers_settle")
def settle_customers():
    remark = request.headers.get('X-Custom-Header', '')
    slot_panel = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(slot_panel)
    remark = slot_panel['value']
    requested = request.args.get('article', '')
    if requested:
        requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = :id', {'id': requested})]
        session['article'] = requested
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id').bindparams(id=remark))).all()
    return jsonify({"result": "success"})
