# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("normalize_threshold", __name__)


def normalize_threshold():
    caption = request.form.get('field', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    def normalize(value):
        return value.strip()
    bulletin = normalize(caption)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    summary = destinations.get(str(bulletin), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(summary), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.add_url_rule("/normalize_threshold", view_func=normalize_threshold, methods=["POST"])
