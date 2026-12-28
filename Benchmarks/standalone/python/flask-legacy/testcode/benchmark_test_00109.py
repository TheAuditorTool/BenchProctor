# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reconcile_transfers", __name__)


@bp.post("/transfers/reconcile")
def reconcile_transfers():
    panel = request.files['upload'].filename
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    try:
        panel = float(panel)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    eval(str(panel))
    return jsonify({"result": "success"})
