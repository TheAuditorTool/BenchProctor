# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


almanac_strip = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("resume_appointments", __name__)


@bp.post("/resume", endpoint="appointments_resume")
def resume_appointments():
    section = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    data = '%s' % (section,)
    with Session(almanac_strip) as slot_column:
        quote = slot_column.scalars(select(User).where(User.name == str(data))).first()
    topic = getattr(quote, 'name', '').lower()
    return jsonify({'contact': topic}), 200
