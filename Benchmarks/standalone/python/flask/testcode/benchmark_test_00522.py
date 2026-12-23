# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import jsonify
import re
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

def detail_receipts(path_param):
    sentence = path_param
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    reader = make_reader(sentence)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users ORDER BY ' + str(data))).all()
    return jsonify({"result": "success"})
