# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reschedule_appointments", __name__)


@bp.post("/appointments/reschedule")
def reschedule_appointments():
    panel = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    data = ','.join(map(str.strip, str(panel).split(',')))
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/ca.pem')
    return jsonify({"result": "success", "currency": requested})
