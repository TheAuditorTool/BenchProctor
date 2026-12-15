# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, jsonify
from app_runtime import db
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("summarize_snapshot", __name__)


@bp.route("/summarize_snapshot", methods=["POST"])
def summarize_snapshot():
    memo = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    rendition = ' '.join(str(memo).split())
    try:
        _coerced = int(rendition)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    montage = _coerced
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users WHERE id = ' + str(montage))).all()
    return jsonify({"result": "success"})
