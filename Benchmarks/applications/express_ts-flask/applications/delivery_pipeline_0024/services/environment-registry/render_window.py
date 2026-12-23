# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("render_window", __name__)


def render_window():
    passage = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    heading = ','.join(parts)
    heading = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(heading), '')
    httpx.request('GET', str(heading), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/render_window", view_func=render_window, methods=["POST"])
