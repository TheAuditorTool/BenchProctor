# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("normalize_summary", __name__)


@bp.route("/normalize_summary", methods=["POST"])
def normalize_summary():
    subject = (_amqp_receive('app-events') or b'').decode()
    rendition = subject if subject else 'default'
    parsed = json.loads(rendition)
    return jsonify({'parsed': str(parsed)}), 200
