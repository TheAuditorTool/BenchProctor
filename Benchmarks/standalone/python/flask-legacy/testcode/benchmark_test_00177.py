# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("lock_claims", __name__)


@bp.post("/claims/lock")
def lock_claims():
    host_value = request.headers.get('Host', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(host_value)
    eval(str(data))
    return jsonify({"result": "success"})
