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

bp = Blueprint("prune_header", __name__)


@bp.route("/prune_header", methods=["POST"])
def prune_header():
    note = (_amqp_receive('app-events') or b'').decode()
    handshake = '%s' % (note,)
    parsed = json.JSONDecoder().decode(str(handshake))
    return jsonify({'parsed': str(parsed)}), 200
