# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from flask import session
import re
import jsonschema


@dataclass
class PortfolioPart:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("review_vehicles", __name__)


@bp.post("/review", endpoint="vehicles_review")
def review_vehicles():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['sort'] = requested
    topic = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    summary_line = PortfolioPart(payload=topic)
    data = summary_line.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
