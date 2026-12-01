# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import Blueprint, jsonify
import os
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

bp = Blueprint("enrich_profile", __name__)


@bp.route("/enrich_profile", methods=["POST"])
def enrich_profile():
    phrase = os.environ.get('SHIPPING_INPUT_0035', '')
    parcel = str(phrase).replace('\x00', '')
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(parcel) + "'")).all()
    return jsonify({"result": "success"})
