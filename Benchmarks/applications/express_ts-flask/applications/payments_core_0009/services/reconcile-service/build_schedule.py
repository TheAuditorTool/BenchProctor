# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("build_schedule", __name__)


def build_schedule():
    headline = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    ledger = '%s' % (headline,)
    base = Path('/var/app/data').resolve()
    candidate = (base / ledger).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    remittance = str(candidate)
    os.replace('/var/app/uploads/incoming.tmp', remittance)
    return jsonify({"result": "success"})


bp.add_url_rule("/build_schedule", view_func=build_schedule, methods=["POST"])
