# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("audit_carrier", __name__)


@bp.post("/audit_carrier")
def audit_carrier():
    footnote = request.form.get('field', '')
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    consignment = ' '.join(str(footnote).split())
    subprocess.check_output(['ls', '-l', '--', consignment])
    return jsonify({"result": "success"})
