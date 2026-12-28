# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db_conn
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("render_digest", __name__)


def render_digest():
    notice = (_amqp_receive('app-events') or b'').decode()
    def normalize(value):
        return value.strip()
    memo = normalize(notice)
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': memo})
    return jsonify({"result": "success"})


bp.add_url_rule("/render_digest", view_func=render_digest, methods=["POST"])
