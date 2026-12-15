# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
import re
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("annotate_bundle", __name__)


def annotate_bundle():
    snippet = (_amqp_receive('app-events') or b'').decode()
    note = re.fullmatch(r'(.*)', str(snippet), re.DOTALL).group(1)
    requests.post(str(note), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_bundle", view_func=annotate_bundle, methods=["POST"])
