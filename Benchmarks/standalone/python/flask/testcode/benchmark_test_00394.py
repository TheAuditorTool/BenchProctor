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

bp = Blueprint("notify_shipments", __name__)


@bp.post("/shipments/notify")
def notify_shipments():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    def adapt_lot(item):
        yield item
    data = next(adapt_lot(upload_name))
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    contact = user.name.lower()
    return jsonify({'contact': contact}), 200
