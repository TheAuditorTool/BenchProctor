# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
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

bp = Blueprint("compute_tax", __name__)


def compute_tax():
    arrears = (request.get_json(silent=True) or {}).get("billing_payload", "")
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(arrears) + "'"))).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/compute_tax", view_func=compute_tax, methods=["POST"])
