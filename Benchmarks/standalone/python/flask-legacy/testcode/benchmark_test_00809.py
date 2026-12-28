# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("reassign_listings", __name__)


@bp.post("/listings/reassign/<path:path_param>")
def reassign_listings(path_param):
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('base=' + str(requested),))
    block = path_param
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = ' '.join(str(block).split())
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
