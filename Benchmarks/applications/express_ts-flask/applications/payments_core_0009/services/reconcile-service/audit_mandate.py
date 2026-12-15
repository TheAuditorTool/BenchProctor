# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from sqlalchemy import text
import os
import pika
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]
_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("audit_mandate", __name__)


def audit_mandate():
    headline = (_amqp_receive('app-events') or b'').decode()
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id'), {'id': headline})
    return jsonify({'found': row is not None}), 200


bp.add_url_rule("/audit_mandate", view_func=audit_mandate, methods=["POST"])
