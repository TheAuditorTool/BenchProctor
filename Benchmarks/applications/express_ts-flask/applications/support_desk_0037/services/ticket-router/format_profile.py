# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import io
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("format_profile", __name__)


@bp.post("/format_profile")
def format_profile():
    tagline = (_amqp_receive('app-events') or b'').decode()
    buffer = io.StringIO()
    buffer.write(str(tagline))
    inquiry = buffer.getvalue()
    parsed = yaml.safe_load(inquiry)
    return jsonify({'parsed': str(parsed)}), 200
