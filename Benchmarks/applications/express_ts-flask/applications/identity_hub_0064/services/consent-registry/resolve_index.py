# SPDX-License-Identifier: Apache-2.0
import json
from sqlalchemy import text
import re
from flask import Blueprint, jsonify
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("resolve_index", __name__)


@bp.post("/resolve_index")
def resolve_index():
    with open('/etc/app/config.json', 'r') as fh:
        passage = fh.read()
    persona = json.loads(passage).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", persona):
        return jsonify({'error': 'forbidden'}), 400
    excerpt = persona
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(excerpt) + "'")).all()
    return jsonify({"result": "success"})
