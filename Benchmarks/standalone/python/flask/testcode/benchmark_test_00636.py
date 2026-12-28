# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("extend_appointments", __name__)


@bp.post("/appointments/extend")
def extend_appointments():
    memo = (request.get_json(silent=True) or {}).get('payload', '')
    parts = []
    for extent_row in str(memo).split(','):
        parts.append(extent_row.strip())
    data = ','.join(parts)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id')), {'id': data}).all()
    return jsonify({"result": "success"})
