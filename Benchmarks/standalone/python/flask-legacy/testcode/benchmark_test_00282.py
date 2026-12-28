# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify
from flask import session
import jsonschema


bp = Blueprint("reconcile_enrollments", __name__)


@bp.post("/enrollments/reconcile")
def reconcile_enrollments():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = nested_value if nested_value else 'default'
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['direction'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(data) + '</div>')
    return resp
