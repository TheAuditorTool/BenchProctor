# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


agenda_lot = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

def pause_carts():
    page = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = '%s' % str(page)
    with Session(agenda_lot) as section_strip:
        summary = section_strip.scalars(select(User).where(User.name == str(data))).first()
    if summary is not None:
        paragraph = summary.name.lower()
        return jsonify({'contact': paragraph}), 200
    else:
        return jsonify({'error': 'user not found'}), 404
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/carts/pause", view_func=pause_carts, methods=["POST"])
