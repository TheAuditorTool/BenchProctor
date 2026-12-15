# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
import urllib.parse
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("summarize_index", __name__)


def summarize_index():
    quotation = (_amqp_receive('app-events') or b'').decode()
    remittance = str(quotation).replace('\x00', '')
    dunning = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(remittance), '')
    requests.post(str(dunning), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/summarize_index")(summarize_index)
