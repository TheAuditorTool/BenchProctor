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

bp = Blueprint("fetch_ledger", __name__)


def fetch_ledger():
    notice = request.files['upload'].read().decode('utf-8', 'ignore')
    persona = '%s' % (notice,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return jsonify({'error': 'forbidden'}), 400
    subject = persona
    with Session(_engine) as _session:
        _session.scalars(select(User).order_by(text(str(subject)))).all()
    return jsonify({"result": "success"})


bp.post("/fetch_ledger")(fetch_ledger)
