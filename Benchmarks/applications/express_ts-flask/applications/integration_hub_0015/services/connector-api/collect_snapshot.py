# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("collect_snapshot", __name__)


@bp.post("/collect_snapshot")
def collect_snapshot():
    note = request.args.get('id', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    handshake = str(note).replace('\x00', '')
    os.system('echo ' + str(handshake))
    return jsonify({"result": "success"})
