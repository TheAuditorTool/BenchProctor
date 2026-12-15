# SPDX-License-Identifier: Apache-2.0
import shutil
from pathlib import Path
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("enrich_header", __name__)


def enrich_header():
    tagline = request.headers.get('Origin', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    def normalize(value):
        return value.strip()
    parcel = normalize(tagline)
    base = Path('/var/app/data').resolve()
    candidate = (base / parcel).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    consignment = str(candidate)
    shutil.copy(consignment, '/var/app/exports/')
    return jsonify({"result": "success"})


bp.add_url_rule("/enrich_header", view_func=enrich_header, methods=["POST"])
