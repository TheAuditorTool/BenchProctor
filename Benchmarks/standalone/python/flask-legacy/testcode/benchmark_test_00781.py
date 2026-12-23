# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("cancel_returns", __name__)


@bp.post("/returns/cancel")
def cancel_returns():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = ','.join(map(str.strip, str(upload_text).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
