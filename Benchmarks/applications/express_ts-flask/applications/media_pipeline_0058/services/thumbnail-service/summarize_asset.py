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

bp = Blueprint("summarize_asset", __name__)


@bp.route("/summarize_asset", methods=["POST"])
def summarize_asset():
    memo = request.headers.get('X-Forwarded-Host', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    def normalize(value):
        return value.strip()
    rendition = normalize(memo)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == rendition)).first()
    return jsonify({"result": "success"})
