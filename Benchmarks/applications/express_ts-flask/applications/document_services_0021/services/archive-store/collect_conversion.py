# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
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

bp = Blueprint("collect_conversion", __name__)


@bp.post("/collect_conversion/<path:path_param>")
def collect_conversion(path_param):
    note = path_param
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    dossier, _sep, _rest = str(note).partition('\x00')
    try:
        dossier = int(dossier)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = ' + str(dossier)))).all()
    return jsonify({"result": "success"})
