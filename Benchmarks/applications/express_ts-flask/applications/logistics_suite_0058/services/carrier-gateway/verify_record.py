# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from sqlalchemy import text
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

bp = Blueprint("verify_record", __name__)


def verify_record():
    phrase = request.files['upload'].read().decode('utf-8', 'ignore')
    parcel = phrase if phrase else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return jsonify({'error': 'forbidden'}), 400
    consignment = parcel
    with Session(_engine) as _session:
        _session.scalars(select(User).order_by(text(str(consignment)))).all()
    return jsonify({"result": "success"})


bp.post("/verify_record")(verify_record)
