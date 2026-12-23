# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from app_runtime import db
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

bp = Blueprint("plan_wishlists", __name__)


@bp.post("/wishlists/plan")
def plan_wishlists():
    subject = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_wishlists',)) or {'value': ''})['value']
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(subject) + "'"))).all()
    return jsonify({"result": "success"})


@bp.post("/wishlists/plan/draft")
def store_plan_wishlists():
    chunk_lot = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_wishlists', chunk_lot))
    return jsonify({'saved': True}), 200
