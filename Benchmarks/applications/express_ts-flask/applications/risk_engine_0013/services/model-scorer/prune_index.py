# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import json
import re
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("prune_index", __name__)


@bp.route("/prune_index", methods=["POST"])
def prune_index():
    headline = (_amqp_receive('app-events') or b'').decode()
    try:
        verdict = json.loads(headline).get('value', headline)
    except (json.JSONDecodeError, AttributeError):
        verdict = headline
    parsed = urlparse(verdict)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", verdict) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    grievance = verdict
    requests.get(str(grievance), allow_redirects=False)
    return jsonify({"result": "success"})
