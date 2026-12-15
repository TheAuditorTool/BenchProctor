# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("enrich_survey", __name__)


@bp.route("/enrich_survey", methods=["POST"])
def enrich_survey():
    note = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    grievance = str(note).replace('\x00', '')
    base = Path('/var/app/data').resolve()
    candidate = (base / grievance).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    inquiry = str(candidate)
    os.replace('/var/app/uploads/incoming.tmp', inquiry)
    return jsonify({"result": "success"})
