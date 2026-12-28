# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("rate_lots", __name__)


@bp.post("/rate/<path:path_param>", endpoint="lots_rate")
def rate_lots(path_param):
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('base=' + str(requested),))
    detail = path_param
    _request_doc = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail = _request_doc['value']
    data = ' '.join(str(detail).split())
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
