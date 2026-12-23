# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("validate_checkpoint", __name__)


def validate_checkpoint():
    snippet = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(snippet)):
        return jsonify({'error': 'forbidden'}), 400
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(snippet))
    return jsonify({"result": "success"})


bp.add_url_rule("/validate_checkpoint", view_func=validate_checkpoint, methods=["POST"])
