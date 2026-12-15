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

bp = Blueprint("rotate_stream", __name__)


def rotate_stream():
    footnote = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    montage = '%s' % (footnote,)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(montage) + "'"))).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/rotate_stream", view_func=rotate_stream, methods=["POST"])
