# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import socket
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("price_venues", __name__)


@bp.post("/venues/price/<path:path_param>")
def price_venues(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    parts = []
    for token in str(path_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(processed)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
