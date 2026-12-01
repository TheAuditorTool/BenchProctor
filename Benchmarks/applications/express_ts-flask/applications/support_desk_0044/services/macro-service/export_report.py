# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import socket
import urllib.parse
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("export_report", __name__)


@bp.route("/export_report", methods=["POST"])
def export_report():
    citation = (_amqp_receive('app-events') or b'').decode()
    s = socket.create_connection((urllib.parse.urlparse(str(citation)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
