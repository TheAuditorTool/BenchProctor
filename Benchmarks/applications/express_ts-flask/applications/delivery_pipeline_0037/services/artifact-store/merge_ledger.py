# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
import re
from flask import Blueprint, request, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("merge_ledger", __name__)


@bp.route("/merge_ledger", methods=["POST"])
def merge_ledger():
    synopsis = request.files['upload'].filename
    strip_value = lambda v: v.strip()
    summary = strip_value(synopsis)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", summary):
        return jsonify({'error': 'forbidden'}), 400
    headline = summary
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(headline) + "'")).all()
    return jsonify({"result": "success"})
