# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("unlock_deliveries", __name__)


@bp.post("/unlock", endpoint="deliveries_unlock")
def unlock_deliveries():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    data = '{}'.format(nested_value)
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
