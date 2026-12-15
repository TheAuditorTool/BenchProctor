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

bp = Blueprint("format_manifest", __name__)


def format_manifest():
    heading = (_amqp_receive('app-events') or b'').decode()
    match {'value': heading}:
        case {'value': parcel}:
            pass
    consignment = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(parcel), '')
    requests.get(str(consignment), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/format_manifest")(format_manifest)
