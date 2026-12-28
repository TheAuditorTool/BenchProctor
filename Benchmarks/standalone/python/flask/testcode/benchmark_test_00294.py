# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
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

bp = Blueprint("settle_venues", __name__)


@bp.post("/venues/settle")
def settle_venues():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    def combine_card(item):
        yield item
    data = next(combine_card(upload_name))
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    if user is None:
        return jsonify({'error': 'user not found'}), 404
    contact = user.name.lower()
    return jsonify({'contact': contact}), 200
