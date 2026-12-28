# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, jsonify
import urllib.parse
import re
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("build_macro", __name__)


def build_macro():
    heading = (_amqp_receive('app-events') or b'').decode()
    grievance = re.fullmatch(r'(.*)', str(heading), re.DOTALL).group(1)
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(grievance), '')
    with httpx.Client(base_url=str(grievance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/build_macro")(build_macro)
