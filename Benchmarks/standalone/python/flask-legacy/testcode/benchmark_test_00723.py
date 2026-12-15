# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("notify_tours", __name__)


@bp.post("/tours/notify")
def notify_tours():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = str(upload_text).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return jsonify({"result": "success"})
