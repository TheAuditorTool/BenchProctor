# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, jsonify
import requests
import re
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("normalize_checkpoint", __name__)


def normalize_checkpoint():
    synopsis = requests.get('https://api.partner.example.com/v1/profile').text
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    byline = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return jsonify({'error': 'forbidden'}), 400
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users ORDER BY ' + str(byline))).all()
    return jsonify({"result": "success"})


bp.add_url_rule("/normalize_checkpoint", view_func=normalize_checkpoint, methods=["POST"])
