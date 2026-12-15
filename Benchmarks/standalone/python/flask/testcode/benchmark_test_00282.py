# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from flask import request, jsonify
import re
import jsonschema


bp = Blueprint("close_venues", __name__)


@bp.post("/venues/close")
def close_venues():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = multipart_value if multipart_value else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    current_app.config['ACTIVE_TENANT'] = str(processed)
    return jsonify({"result": "success"})
