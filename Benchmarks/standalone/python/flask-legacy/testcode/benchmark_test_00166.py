# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("notify_fleets", __name__)


@bp.post("/notify", endpoint="fleets_notify")
def notify_fleets():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    block = str(nested_value).split(',')
    data = ' '.join(block)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
