# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("fetch_config", __name__)


def fetch_config():
    memo = request.get_data(as_text=True)
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    memo = destinations.get(str(memo), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(memo), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/fetch_config")(fetch_config)
