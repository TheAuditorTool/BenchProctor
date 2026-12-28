# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
import os
import pika
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


def make_reader(raw):
    def read():
        return raw.strip()
    return read
def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]
_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

bp = Blueprint("load_header", __name__)


@bp.post("/load_header")
def load_header():
    note = (_amqp_receive('app-events') or b'').decode()
    reader = make_reader(note)
    handshake = reader()
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(handshake) + "'"))).all()
    return jsonify({"result": "success"})
