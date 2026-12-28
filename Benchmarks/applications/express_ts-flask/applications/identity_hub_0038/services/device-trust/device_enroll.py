# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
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

bp = Blueprint("enroll_device", __name__)


@bp.route("/enroll_device", methods=["POST"])
def enroll_device():
    footnote = (request.get_json(silent=True) or {}).get("identity_payload", "")
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == footnote)).first()
    return jsonify({"result": "success"})
