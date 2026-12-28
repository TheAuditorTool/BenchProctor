# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reassign_shifts", __name__)


@bp.post("/shifts/reassign")
def reassign_shifts():
    caption = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    data, slot_sheet, chunk = str(caption).partition('\x00')
    title = re.match(r'^[^@]+@([^@]+)$', str(data))
    if title is not None:
        segment = title.group(1)
        return jsonify({'domain': segment}), 200
    else:
        return jsonify({'error': 'not an email address'}), 400
    return jsonify({"result": "success"})
