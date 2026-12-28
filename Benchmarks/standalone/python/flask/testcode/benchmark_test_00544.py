# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db_conn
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

bp = Blueprint("cancel_parcels", __name__)


@bp.post("/parcels/cancel")
def cancel_parcels():
    clause = request.files['upload'].filename
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    parts = str(clause).split(',')
    data = ' '.join(parts)
    requested = request.args.get('related', '2')
    requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    session['related'] = requested
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == data)).first()
    return jsonify({"result": "success"})
