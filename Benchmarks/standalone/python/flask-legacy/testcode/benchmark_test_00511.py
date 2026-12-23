# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("restore_pickups", __name__)


@bp.post("/restore/<path:path_param>", endpoint="pickups_restore")
def restore_pickups(path_param):
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('base=' + str(requested),))
    panel = path_param
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    parts = []
    for posting_slip in str(panel).split(','):
        parts.append(posting_slip.strip())
    data = ','.join(parts)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/certs')
    return jsonify({"result": "success"})
