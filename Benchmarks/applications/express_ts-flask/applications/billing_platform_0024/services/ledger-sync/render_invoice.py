# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("render_invoice", __name__)


def render_invoice():
    quotation = redis_client.get('user_data')
    remittance = quotation if quotation else 'default'
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('"' + str(remittance).replace('"', '""') + '" IS NOT NULL'))).all()
    return jsonify({"result": "success"})


bp.post("/render_invoice")(render_invoice)
