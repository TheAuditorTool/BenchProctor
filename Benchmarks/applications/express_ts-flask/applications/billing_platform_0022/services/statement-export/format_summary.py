# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("format_summary", __name__)


@bp.post("/format_summary")
def format_summary():
    memo = request.args.get('id', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    remittance = unquote(memo)
    subprocess.run('echo ' + str(remittance), shell=True)
    return jsonify({"result": "success"})
