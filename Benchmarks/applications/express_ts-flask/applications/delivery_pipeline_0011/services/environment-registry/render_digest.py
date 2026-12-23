# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("render_digest", __name__)


def render_digest():
    passage = request.form.get('field', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    phrase = [item for item in [passage, None] if item is not None][0]
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    phrase = destinations.get(str(phrase), 'https://status.pycdn.io/health')
    requests.head(str(phrase), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/render_digest")(render_digest)
