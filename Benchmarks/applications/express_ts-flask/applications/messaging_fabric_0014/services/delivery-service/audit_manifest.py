# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("audit_manifest", __name__)


@bp.post("/audit_manifest")
def audit_manifest():
    summary = request.headers.get('Authorization', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    bulletin = summary if summary else 'default'
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', bulletin)
    return jsonify({"result": "success"})
