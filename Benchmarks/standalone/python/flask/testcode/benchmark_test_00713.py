# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from flask import request, jsonify
import jsonschema


bp = Blueprint("resume_rentals", __name__)


@bp.post("/rentals/resume")
def resume_rentals():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = str(multipart_value).replace('\x00', '')
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    current_app.config['ACTIVE_TENANT'] = str(processed)
    return jsonify({"result": "success"})
