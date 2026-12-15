# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, jsonify
import jsonschema


bp = Blueprint("tally_payouts", __name__)


@bp.post("/tally/<path:path_param>", endpoint="payouts_tally")
def tally_payouts(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    parts = []
    for token in str(path_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
