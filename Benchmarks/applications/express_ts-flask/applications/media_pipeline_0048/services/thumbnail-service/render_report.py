# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
import os
import pika


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("render_report", __name__)


@bp.route("/render_report", methods=["POST"])
def render_report():
    subject = (_amqp_receive('app-events') or b'').decode()
    rendition = RequestPayload(subject).value
    requests.get(str(rendition), allow_redirects=False)
    return jsonify({"result": "success"})
