# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("audit_dispute", __name__)


@bp.post("/audit_dispute")
def audit_dispute():
    tagline = request.args.get('id', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    disbursement = tagline if tagline else 'default'
    subprocess.run(['sh'], input='ls -l -- ' + str(disbursement), text=True, capture_output=True)
    return jsonify({"result": "success"})
