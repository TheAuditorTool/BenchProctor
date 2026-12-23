# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("summarize_roster", __name__)


def summarize_roster():
    blurb = request.args.get('id', '')
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    handshake = re.fullmatch(r'(.*)', str(blurb), re.DOTALL).group(1)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(handshake), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_roster", view_func=summarize_roster, methods=["POST"])
