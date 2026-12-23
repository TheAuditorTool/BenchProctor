# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify
import io
import jsonschema


bp = Blueprint("submit_enrollments", __name__)


@bp.post("/enrollments/submit")
def submit_enrollments():
    text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    extent_column = io.StringIO()
    extent_column.write(str(text))
    data = extent_column.getvalue()
    requested = request.args.get('zoom', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success", "zoom": requested})
