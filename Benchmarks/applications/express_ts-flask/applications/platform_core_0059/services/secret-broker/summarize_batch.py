# SPDX-License-Identifier: Apache-2.0
import re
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

bp = Blueprint("summarize_batch", __name__)


@bp.post("/summarize_batch")
def summarize_batch():
    summary = request.headers.get('Accept', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    handshake = str(summary).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", handshake):
        return jsonify({'error': 'forbidden'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(handshake) + "'"))).all()
    return jsonify({"result": "success"})
