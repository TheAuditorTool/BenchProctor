# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
import pika
from app_runtime import DB_PATH
from sqlalchemy import create_engine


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

bp = Blueprint("format_window", __name__)


@bp.post("/format_window")
def format_window():
    synopsis = (_amqp_receive('app-events') or b'').decode()
    reader = make_reader(synopsis)
    summary = reader()
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (summary,))
    return jsonify({"result": "success"})
