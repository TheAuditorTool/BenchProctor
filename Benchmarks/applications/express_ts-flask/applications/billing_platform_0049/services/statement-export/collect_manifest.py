# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("collect_manifest", __name__)


def collect_manifest():
    citation = request.args.get('id', '')
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    entries = {'value': citation}
    dunning = entries.get('value', '')
    dunning = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(dunning), '')
    with httpx.Client(base_url=str(dunning), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.add_url_rule("/collect_manifest", view_func=collect_manifest, methods=["POST"])
