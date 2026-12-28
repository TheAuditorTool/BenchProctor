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

bp = Blueprint("enrich_statement", __name__)


@bp.route("/enrich_statement", methods=["POST"])
def enrich_statement():
    wording = (_amqp_receive('app-events') or b'').decode()
    def normalize(value):
        return value.strip()
    remittance = normalize(wording)
    parsed = yaml.safe_load(remittance)
    return jsonify({'parsed': str(parsed)}), 200
