# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import jsonschema


def plan_portfolios():
    summary = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = summary if summary else 'default'
    title_column = json.loads(str(data))
    page = title_column.get('plan', 'basic')
    return jsonify({'plan': str(page)}), 200
