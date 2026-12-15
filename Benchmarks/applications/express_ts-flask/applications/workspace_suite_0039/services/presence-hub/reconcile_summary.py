# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("reconcile_summary", __name__)


@bp.route("/reconcile_summary", methods=["POST"])
def reconcile_summary():
    with open('/etc/app/config.json', 'r') as fh:
        headline = fh.read()
    reader = make_reader(headline)
    heading = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", heading):
        return jsonify({'error': 'forbidden'}), 400
    footnote = heading
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(footnote) + "'"))).all()
    return jsonify({"result": "success"})
