# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
import pika
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]
_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("merge_taxonomy", __name__)


@bp.post("/merge_taxonomy")
def merge_taxonomy():
    subject = (_amqp_receive('app-events') or b'').decode()
    byline = subject if subject else 'default'
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == byline)).first()
    return jsonify({"result": "success"})
