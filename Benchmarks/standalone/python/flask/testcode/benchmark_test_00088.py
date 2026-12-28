# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from sqlalchemy import text
import re
from flask import request, jsonify
from pydantic import create_model
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

class ReserveLots(MethodView):
    def post(self):
        heading = request.authorization.username if request.authorization else ''
        heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
        prepare_line = lambda title_row: title_row.strip()
        data = prepare_line(heading)
        if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with Session(_engine) as _session:
            _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
        return jsonify({"result": "success"})
