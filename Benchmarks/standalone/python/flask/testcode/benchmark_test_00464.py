# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("plan_pickups", __name__)


@bp.post("/plan", endpoint="pickups_plan")
def plan_pickups():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    data = ','.join(map(str.strip, str(header_value).split(',')))
    settings = json.loads(str(data))
    if settings is not None:
        tier = settings.get('plan', 'basic')
        return jsonify({'plan': str(tier)}), 200
    else:
        return jsonify({'error': 'no settings'}), 400
    return jsonify({"result": "success"})
