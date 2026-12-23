# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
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

def reschedule_grants():
    subject = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_grants',)) or {'value': ''})['value']
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id').bindparams(id=subject))).all()
    return jsonify({"result": "success"})


def store_reschedule_grants():
    extent_column = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_grants', extent_column))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/grants/reschedule", view_func=reschedule_grants, methods=["POST"])
    app.add_url_rule("/grants/reschedule/draft", view_func=store_reschedule_grants, methods=["POST"])
