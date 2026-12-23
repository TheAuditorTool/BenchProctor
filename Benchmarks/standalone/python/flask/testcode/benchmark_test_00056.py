# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from pydantic import create_model
from app_runtime import db, db_conn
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

bp = Blueprint("resume_tickets", __name__)


@bp.post("/tickets/resume")
def resume_tickets():
    requested = request.args.get('article', '3')
    requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = ?', (requested,))]
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('article=' + str(requested),))
    caption = request.headers.get('Accept', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    parts = str(caption).split(',')
    data = ' '.join(parts)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
    return jsonify({"result": "success"})
