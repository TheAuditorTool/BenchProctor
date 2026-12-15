# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
from marshmallow import Schema, fields
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("verify_profile", __name__)


def verify_profile():
    citation = request.headers.get('User-Agent', '')
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    parts = str(citation).split(',')
    dunning = ' '.join(parts)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(dunning) + "'"))).all()
    return jsonify({"result": "success"})


bp.post("/verify_profile")(verify_profile)
