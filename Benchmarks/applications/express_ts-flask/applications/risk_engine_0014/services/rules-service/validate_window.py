# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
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

bp = Blueprint("validate_window", __name__)


@bp.post("/validate_window/<path:path_param>")
def validate_window(path_param):
    summary = path_param
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    parts = str(summary).split(',')
    grievance = ' '.join(parts)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == grievance)).first()
    return jsonify({"result": "success"})
