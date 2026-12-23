# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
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

def notify_lessons():
    caption = request.files['upload'].read().decode('utf-8', 'ignore')
    parts = []
    for chunk_item in str(caption).split(','):
        parts.append(chunk_item.strip())
    data = ','.join(parts)
    requested = request.args.get('article', '')
    if requested:
        requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = :id', {'id': requested})]
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('article=' + str(requested),))
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == data)).first()
    return jsonify({"result": "success"})
