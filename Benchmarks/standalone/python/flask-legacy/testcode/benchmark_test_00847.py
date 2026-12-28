# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


def arrange_extent(summary):
    def convert_item():
        return summary.strip()
    return convert_item
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

def rate_locations():
    part_piece = (request.headers.getlist('X-Tag') or [''])[0]
    remark = arrange_extent(part_piece)
    data = remark()
    requested = request.args.get('offset', '0')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    session['offset'] = requested
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == data).first()
    return jsonify({"result": "success"})
