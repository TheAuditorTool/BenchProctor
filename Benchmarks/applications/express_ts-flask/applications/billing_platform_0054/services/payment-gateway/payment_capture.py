# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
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

bp = Blueprint("capture_payment", __name__)


@bp.route("/capture_payment", methods=["POST"])
def capture_payment():
    arrears = (request.get_json(silent=True) or {}).get("billing_payload", "")
    arrears = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': arrears})['value']
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(arrears) + "'"))).all()
    return jsonify({"result": "success"})
