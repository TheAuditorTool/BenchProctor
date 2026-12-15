# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("plan_visits", __name__)


@bp.post("/visits/plan")
def plan_visits():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    match {'value': multipart_value}:
        case {'value': data}:
            pass
    eval(str(data))
    return jsonify({"result": "success"})
