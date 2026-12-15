# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reconcile_snapshot", __name__)


def reconcile_snapshot():
    phrase = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    parcel = str(phrase).replace('\x00', '')
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(parcel))
    return jsonify({"result": "success"})


bp.post("/reconcile_snapshot")(reconcile_snapshot)
