# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import socket
import urllib.parse
from app_runtime import redis_client


bp = Blueprint("archive_ledger", __name__)


def archive_ledger():
    excerpt = redis_client.get('user_data')
    pending = list(str(excerpt).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    summary = ','.join(collected)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    quotation = destinations.get(str(summary), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(quotation)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.post("/archive_ledger")(archive_ledger)
