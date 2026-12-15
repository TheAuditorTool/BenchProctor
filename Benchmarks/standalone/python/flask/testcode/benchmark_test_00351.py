# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model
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

def rank_proposals():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data, _sep, _rest = str(nested_value).partition('\x00')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == data)).first()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/proposals/rank", view_func=rank_proposals, methods=["POST"])
