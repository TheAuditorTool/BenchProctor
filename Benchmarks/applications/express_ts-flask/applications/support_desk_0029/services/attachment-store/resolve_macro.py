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

bp = Blueprint("resolve_macro", __name__)


@bp.route("/resolve_macro", methods=["POST"])
def resolve_macro():
    transcript = request.get_data(as_text=True)
    if transcript:
        inquiry = transcript
    else:
        inquiry = ''
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == inquiry)).first()
    return jsonify({"result": "success"})
