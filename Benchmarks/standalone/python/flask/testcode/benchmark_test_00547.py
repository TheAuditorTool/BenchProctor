# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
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

def estimate_shipments():
    caption = request.files['upload'].filename
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    if caption:
        data = caption
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).order_by(text(str(data)))).all()
    return jsonify({"result": "success"})
