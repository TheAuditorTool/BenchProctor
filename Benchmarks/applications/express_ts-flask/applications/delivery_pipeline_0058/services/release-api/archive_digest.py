# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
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

bp = Blueprint("archive_digest", __name__)


@bp.post("/archive_digest")
def archive_digest():
    footnote = os.environ.get('DELIVERY_INPUT_0058', '')
    if footnote:
        summary = footnote
    else:
        summary = ''
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == summary)).first()
    return jsonify({"result": "success"})
