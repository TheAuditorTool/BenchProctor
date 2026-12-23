# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from flask import session
import re
import jsonschema


@dataclass
class VolumeRow:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("rate_tours", __name__)


@bp.post("/tours/rate")
def rate_tours():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['sort'] = requested
    topic = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    field_part = VolumeRow(payload=topic)
    data = field_part.payload
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
