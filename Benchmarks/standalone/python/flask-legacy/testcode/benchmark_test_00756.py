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


canvas_tile: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")
itinerary_sheet = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("confirm_jobs", __name__)


@bp.post("/confirm", endpoint="jobs_confirm")
def confirm_jobs():
    summary = request.get_data(as_text=True)
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    canvas_tile.set(summary)
    data = canvas_tile.get()
    with Session(itinerary_sheet) as tile_card:
        segment = tile_card.scalars(select(User).where(User.name == str(data))).first()
    cell = segment.name.lower()
    return jsonify({'contact': cell}), 200
