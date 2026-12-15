# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import socket
import urllib.parse
import io
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("prune_digest", __name__)


def prune_digest():
    caption = (_amqp_receive('app-events') or b'').decode()
    buffer = io.StringIO()
    buffer.write(str(caption))
    bulletin = buffer.getvalue()
    s = socket.create_connection((urllib.parse.urlparse(str(bulletin)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.add_url_rule("/prune_digest", view_func=prune_digest, methods=["POST"])
