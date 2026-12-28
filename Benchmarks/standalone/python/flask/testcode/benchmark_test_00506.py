# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("restore_parcels", __name__)


@bp.post("/restore", endpoint="parcels_restore")
def restore_parcels():
    portion = request.headers.get('Referer', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    data = ' '.join(str(portion).split())
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
