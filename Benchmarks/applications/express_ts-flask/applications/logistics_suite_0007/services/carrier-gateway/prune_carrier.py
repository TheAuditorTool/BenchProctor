# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prune_carrier", __name__)


@bp.post("/prune_carrier")
def prune_carrier():
    footnote = request.get_data(as_text=True)
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    strip_value = lambda v: v.strip()
    consignment = strip_value(footnote)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(consignment), 'https://status.pycdn.io/health')
    httpx.request('GET', str(consignment), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
