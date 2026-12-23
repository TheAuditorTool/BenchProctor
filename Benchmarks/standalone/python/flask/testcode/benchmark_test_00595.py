# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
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

def assign_suppliers():
    entry = request.files['upload'].read().decode('utf-8', 'ignore')
    def deliver_unit(cell_tile):
        return cell_tile.strip()
    data = deliver_unit(entry)
    requested = request.args.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == data)).first()
    return jsonify({"result": "success", "tab": requested})


def init_app(app):
    app.add_url_rule("/suppliers/assign", view_func=assign_suppliers, methods=["POST"])
