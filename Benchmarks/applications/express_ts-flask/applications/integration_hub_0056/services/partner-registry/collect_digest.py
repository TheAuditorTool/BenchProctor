# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("collect_digest", __name__)


def collect_digest():
    blurb = request.headers.get('Referer', '')
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    handshake = blurb if blurb else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    requests.get(str(handshake), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/collect_digest", view_func=collect_digest, methods=["POST"])
