# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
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

bp = Blueprint("merge_threshold", __name__)


@bp.post("/merge_threshold")
def merge_threshold():
    transcript = request.headers.get('Authorization', '')
    strip_value = lambda v: v.strip()
    persona = strip_value(transcript)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == persona)).first()
    return jsonify({"result": "success"})
