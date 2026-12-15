# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, request, jsonify
from pydantic import create_model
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

bp = Blueprint("format_batch", __name__)


def format_batch():
    notice = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    addendum = str(notice).replace('\x00', '')
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users WHERE id = :id').bindparams(id=addendum)).all()
    return jsonify({"result": "success"})


bp.post("/format_batch")(format_batch)
