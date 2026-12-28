# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db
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

bp = Blueprint("load_summary", __name__)


def load_summary():
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    persona = passage if passage else 'default'
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == persona)).first()
    return jsonify({"result": "success"})


bp.post("/load_summary")(load_summary)
