# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("show_fleets", __name__)


@bp.post("/show", endpoint="fleets_show")
def show_fleets():
    basic_user = request.authorization.username if request.authorization else ''
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    data = ' '.join(str(basic_user).split())
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    if label is not None:
        value = label.upper()
        return jsonify({'plan': value}), 200
    else:
        return jsonify({'error': 'unknown plan'}), 404
    return jsonify({"result": "success"})
