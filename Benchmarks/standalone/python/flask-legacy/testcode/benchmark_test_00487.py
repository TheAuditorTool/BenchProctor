# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("notify_facilities", __name__)


@bp.post("/facilities/notify")
def notify_facilities():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = field_value if field_value else 'default'
    subprocess.check_output(['ls', '-l', '--', data])
    return jsonify({"result": "success"})
