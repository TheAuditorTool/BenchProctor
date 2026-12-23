# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("reconcile_ledger", __name__)


def reconcile_ledger():
    wording = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    reader = make_reader(wording)
    parcel = reader()
    subprocess.check_output('ls -l -- ' + str(parcel), shell=True)
    return jsonify({"result": "success"})


bp.post("/reconcile_ledger")(reconcile_ledger)
