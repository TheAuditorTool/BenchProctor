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

bp = Blueprint("reconcile_batch", __name__)


@bp.post("/reconcile_batch")
def reconcile_batch():
    snippet = request.authorization.username if request.authorization else ''
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    gauge = str(snippet).replace('\x00', '')
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(gauge) + "'")).all()
    return jsonify({"result": "success"})
