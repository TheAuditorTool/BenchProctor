# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import jsonschema


def review_tasks():
    sheet = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    data = [portion_block for portion_block in [sheet, None] if portion_block is not None][0]
    caption = json.loads(str(data)) or {}
    summary = caption.get('plan', 'basic')
    return jsonify({'plan': str(summary)}), 200
