# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model
from app_runtime import db
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("create_lessons", __name__)


@bp.post("/create", endpoint="lessons_create")
def create_lessons():
    requested = request.args.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('order_by=' + str(requested),))
    item = request.headers.get('X-Forwarded-Host', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    data = ' '.join(str(item).split())
    try:
        data = int(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
    return jsonify({"result": "success"})
