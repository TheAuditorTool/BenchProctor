# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, jsonify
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

bp = Blueprint("verify_threshold", __name__)


@bp.route("/verify_threshold/<path_param>", methods=["POST"])
def verify_threshold(path_param):
    memo = path_param
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    cohort = ','.join(parts)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM "' + str(cohort).replace('"', '""') + '"')).all()
    return jsonify({"result": "success"})
