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

bp = Blueprint("resolve_summary", __name__)


@bp.route("/resolve_summary", methods=["POST"])
def resolve_summary():
    tagline = request.files['upload'].filename
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    persona = str(tagline).replace('\x00', '')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id').bindparams(id=persona))).all()
    return jsonify({"result": "success"})
