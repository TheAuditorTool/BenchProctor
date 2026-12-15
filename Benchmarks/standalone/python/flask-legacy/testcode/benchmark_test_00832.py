# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


bp = Blueprint("cancel_benefits", __name__)


@bp.post("/cancel", endpoint="benefits_cancel")
def cancel_benefits():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    data = ' '.join(str(header_value).split())
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
