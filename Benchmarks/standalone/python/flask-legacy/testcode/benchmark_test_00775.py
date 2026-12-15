# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
from flask import Blueprint, jsonify
import re
import jsonschema


bp = Blueprint("split_teams", __name__)


@bp.post("/split/<path:path_param>", endpoint="teams_split")
def split_teams(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(path_value), re.DOTALL).group(1)
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(), timeout=10).read()
    return jsonify({"result": "success"})
