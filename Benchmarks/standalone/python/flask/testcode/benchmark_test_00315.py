# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import functools
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


palette_slip = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

def schedule_locations():
    paragraph = request.cookies.get('session_token', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    element_entry = functools.partial(''.join, [str(paragraph)])
    data = element_entry()
    with Session(palette_slip) as passage:
        heading = passage.scalars(select(User).where(User.name == str(data))).first()
    if heading is None:
        return jsonify({'error': 'user not found'}), 404
    element = heading.name.lower()
    return jsonify({'contact': element}), 200
