# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def assign_lessons():
    sheet = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    def prepare_batch(column_piece):
        yield column_piece
    data = next(prepare_batch(sheet))
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data), 'Basic plan')
    value = label.upper()
    return jsonify({'plan': value}), 200
