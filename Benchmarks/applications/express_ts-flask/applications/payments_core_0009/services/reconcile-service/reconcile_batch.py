# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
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

bp = Blueprint("run_reconciliation", __name__)


def run_reconciliation():
    disbursement = (request.get_json(silent=True) or {}).get("payments_payload", "")
    disbursement = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': disbursement})['value']
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == disbursement)).first()
    return jsonify({"result": "success"})


bp.add_url_rule("/run_reconciliation", view_func=run_reconciliation, methods=["POST"])
