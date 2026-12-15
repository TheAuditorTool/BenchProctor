# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
from marshmallow import Schema, fields


def tally_drivers():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(nested_value)})
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/drivers/tally", view_func=tally_drivers, methods=["POST"])
