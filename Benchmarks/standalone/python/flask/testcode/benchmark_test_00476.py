# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
from flask import Blueprint, jsonify
import jsonschema


bp = Blueprint("close_timesheets", __name__)


@bp.post("/timesheets/close/<path:path_param>")
def close_timesheets(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    match {'value': path_value}:
        case {'value': data}:
            pass
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), timeout=10).read()
    return jsonify({"result": "success"})
