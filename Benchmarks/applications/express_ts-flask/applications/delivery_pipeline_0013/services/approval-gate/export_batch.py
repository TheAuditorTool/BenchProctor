# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
from sqlalchemy import text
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

bp = Blueprint("export_batch", __name__)


@bp.post("/export_batch")
def export_batch():
    caption = os.environ.get('DELIVERY_INPUT_0013', '')
    subject = ' '.join(str(caption).split())
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(subject) + "'"))).all()
    return jsonify({"result": "success"})
