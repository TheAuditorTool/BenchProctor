# SPDX-License-Identifier: Apache-2.0
import os
import re
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("split_plans", __name__)


@bp.post("/split", endpoint="plans_split")
def split_plans():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = unquote(field_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})
