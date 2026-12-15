# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

bp = Blueprint("enrich_threshold", __name__)


def enrich_threshold():
    notice = (_amqp_receive('app-events') or b'').decode()
    addendum = ','.join(map(str.strip, str(notice).split(',')))
    try:
        parsed = urlparse(addendum)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", addendum) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    byline = addendum
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(byline)).hostname, 80))
    return jsonify({"result": "success"})


bp.post("/enrich_threshold")(enrich_threshold)
