# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


manifesto_leaf = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

def finalize_fleets():
    row = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    data = '%s' % str(row)
    with Session(manifesto_leaf) as notice_part:
        summary = notice_part.scalars(select(User).where(User.name == str(data))).first()
    paragraph = summary.name.lower()
    return jsonify({'contact': paragraph}), 200
