# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("fetch_workspace", __name__)


@bp.route("/fetch_workspace", methods=["POST"])
def fetch_workspace():
    note = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(note) + "'"))).all()
    return jsonify({"result": "success"})
