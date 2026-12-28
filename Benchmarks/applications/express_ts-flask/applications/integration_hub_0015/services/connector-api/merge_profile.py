# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
import re
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("merge_profile", __name__)


@bp.post("/merge_profile")
def merge_profile():
    note = (_amqp_receive('app-events') or b'').decode()
    handshake = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    documents = [json.loads(line) for line in str(handshake).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200
