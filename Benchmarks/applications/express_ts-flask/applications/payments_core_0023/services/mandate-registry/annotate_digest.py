# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("annotate_digest", __name__)


@bp.post("/annotate_digest")
def annotate_digest():
    headline = (_amqp_receive('app-events') or b'').decode()
    disbursement = [item for item in [headline, None] if item is not None][0]
    parsed = yaml.safe_load(disbursement)
    return jsonify({'parsed': str(parsed)}), 200
