# SPDX-License-Identifier: Apache-2.0
import json
import re
from flask import Blueprint, jsonify
import requests
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("resolve_article", __name__)


def resolve_article():
    tagline = requests.get('https://api.partner.example.com/v1/profile').text
    byline = json.loads(tagline).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", byline):
        return jsonify({'error': 'forbidden'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(byline) + "'"))).all()
    return jsonify({"result": "success"})


bp.post("/resolve_article")(resolve_article)
