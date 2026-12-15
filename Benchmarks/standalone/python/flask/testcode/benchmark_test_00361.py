# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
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

bp = Blueprint("extend_teams", __name__)


@bp.post("/extend", endpoint="teams_extend")
def extend_teams():
    referer_value = request.headers.get('Referer', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    data, _sep, _rest = str(referer_value).partition('\x00')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id')), {'id': data}).all()
    return jsonify({"result": "success"})
