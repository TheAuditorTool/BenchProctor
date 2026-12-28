# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
import re
from flask import request, jsonify
import jsonschema


bp = Blueprint("hold_vendors", __name__)


@bp.post("/hold", endpoint="vendors_hold")
def hold_vendors():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    if multipart_value:
        data = multipart_value
    else:
        data = ''
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success"})
