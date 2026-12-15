# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("collect_window", __name__)


@bp.post("/collect_window")
def collect_window():
    note = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    pending = list(str(note).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    handshake = ','.join(collected)
    yaml.load(handshake, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
