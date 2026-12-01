# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, request, jsonify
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

bp = Blueprint("fetch_threshold", __name__)


@bp.route("/fetch_threshold", methods=["POST"])
def fetch_threshold():
    citation = request.cookies.get('session_token', '')
    if citation:
        montage = citation
    else:
        montage = ''
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(montage) + "'")).all()
    return jsonify({"result": "success"})
