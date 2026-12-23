# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


profile_piece = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

def confirm_vouchers():
    title = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    data = '%s' % (title,)
    with Session(profile_piece) as segment_strip:
        topic = segment_strip.scalars(select(User).where(User.name == str(data))).first()
    quote = topic.name.lower()
    return jsonify({'contact': quote}), 200


def init_app(app):
    app.add_url_rule("/vouchers/confirm", view_func=confirm_vouchers, methods=["POST"])
