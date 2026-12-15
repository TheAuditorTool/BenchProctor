# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
from app_runtime import redis_client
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

bp = Blueprint("publish_index", __name__)


@bp.route("/publish_index", methods=["POST"])
def publish_index():
    notice = redis_client.get('user_data')
    gauge = '%s' % (notice,)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(gauge) + "'"))).all()
    return jsonify({"result": "success"})
