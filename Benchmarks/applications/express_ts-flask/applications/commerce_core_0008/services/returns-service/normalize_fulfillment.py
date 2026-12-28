# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("normalize_fulfillment", __name__)


@bp.post("/normalize_fulfillment")
def normalize_fulfillment():
    snippet = os.environ.get('ORDERS_INPUT_0008', '')
    reader = make_reader(snippet)
    voucher = reader()
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('"' + str(voucher).replace('"', '""') + '" IS NOT NULL'))).all()
    return jsonify({"result": "success"})
