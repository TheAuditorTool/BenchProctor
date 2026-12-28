# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("audit_summary", __name__)


@bp.route("/audit_summary", methods=["POST"])
def audit_summary():
    tagline = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    grievance = f'{tagline!s}'
    allowed = {'config.json', 'index.html', 'readme.md'}
    if grievance not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    verdict = '/var/app/data/' + grievance
    os.unlink(verdict)
    return jsonify({"result": "success"})
