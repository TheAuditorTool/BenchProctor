# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, jsonify
import urllib.parse
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("merge_rendition", __name__)


def merge_rendition():
    passage = (_amqp_receive('app-events') or b'').decode()
    rendition = f'{passage!s}'
    rendition = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(rendition), '')
    httpx.request('GET', str(rendition), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/merge_rendition")(merge_rendition)
