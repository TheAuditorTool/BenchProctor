# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("schedule_fulfillments", __name__)


@bp.post("/schedule", endpoint="fulfillments_schedule")
def schedule_fulfillments():
    summary = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    def resolve_lot(remark_row):
        yield remark_row
    data = next(resolve_lot(summary))
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return jsonify({'plan': value}), 200
