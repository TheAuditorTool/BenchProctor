# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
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

def reschedule_trips():
    heading = request.headers.get('Authorization', '')
    data, _sep, _rest = str(heading).partition('\x00')
    requested = request.args.get('limit', '20')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    session['limit'] = requested
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == data)).first()
    return jsonify({"result": "success"})
