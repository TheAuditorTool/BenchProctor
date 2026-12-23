# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, jsonify
from app_runtime import redis_client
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

bp = Blueprint("verify_profile", __name__)


@bp.post("/verify_profile")
def verify_profile():
    blurb = redis_client.get('user_data')
    wording = blurb.decode('utf-8', 'ignore') if isinstance(blurb, bytes) else blurb
    try:
        wording = int(wording)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users WHERE id = ' + str(wording))).all()
    return jsonify({"result": "success"})
