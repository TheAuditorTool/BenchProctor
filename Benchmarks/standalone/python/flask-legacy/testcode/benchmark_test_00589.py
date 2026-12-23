# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from sqlalchemy import text
import jsonschema
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("merge_venues", __name__)


@bp.post("/venues/merge")
def merge_venues():
    remark = request.get_data(as_text=True)
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    def present_item(snapshot_leaf):
        return snapshot_leaf.strip()
    data = present_item(remark)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
    return jsonify({"result": "success"})
