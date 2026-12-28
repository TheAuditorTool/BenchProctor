# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
import contextvars
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


series_stack: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")
layout_row = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("resume_leases", __name__)


@bp.post("/leases/resume")
def resume_leases():
    caption = request.get_data(as_text=True)
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    series_stack.set(caption)
    data = series_stack.get()
    with Session(layout_row) as piece_batch:
        title = piece_batch.scalars(select(User).where(User.name == str(data))).first()
    if title is None:
        return jsonify({'error': 'user not found'}), 404
    segment = title.name.lower()
    return jsonify({'contact': segment}), 200
