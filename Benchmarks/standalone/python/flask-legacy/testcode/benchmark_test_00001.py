# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


catalog_slip = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("summarize_tours", __name__)


@bp.post("/tours/summarize")
def summarize_tours():
    quote = request.headers.get('X-Forwarded-For', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data, chunk_batch, sheet = str(quote).partition('\x00')
    with Session(catalog_slip) as topic:
        title = topic.scalars(select(User).where(User.name == str(data))).first()
    column_item = title.name.lower()
    return jsonify({'contact': column_item}), 200
