# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("reconcile_snapshot", __name__)


def reconcile_snapshot():
    transcript = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    strip_value = lambda v: v.strip()
    ledger = strip_value(transcript)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", ledger):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(ledger), shell=True)
    return jsonify({"result": "success"})


bp.post("/reconcile_snapshot")(reconcile_snapshot)
