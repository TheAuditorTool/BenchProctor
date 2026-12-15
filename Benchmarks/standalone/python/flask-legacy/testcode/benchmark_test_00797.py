# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("plan_drivers", __name__)


@bp.post("/plan", endpoint="drivers_plan")
def plan_drivers():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    data = f'{header_value!s}'
    profile = json.loads(str(data)).get('profile')
    if profile is not None:
        name = profile['display_name'].strip()
        return jsonify({'name': name}), 200
    else:
        return jsonify({'error': 'no profile'}), 400
    return jsonify({"result": "success"})
