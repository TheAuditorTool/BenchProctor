# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


def arrange_batch(extent):
    def assemble_extent():
        return extent.strip()
    return assemble_extent
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("confirm_warehouses", __name__)


@bp.post("/warehouses/confirm")
def confirm_warehouses():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    field_unit = arrange_batch(user_id)
    data = field_unit()
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    contact = user.name.lower()
    return jsonify({'contact': contact}), 200
