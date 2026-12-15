# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import re
from flask import request, jsonify
import jsonschema


bp = Blueprint("enrich_config", __name__)


@bp.post("/enrich_config")
def enrich_config():
    note = request.form.get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", note):
        return jsonify({'error': 'forbidden'}), 400
    blurb = note
    return send_file('/var/app/data/' + str(blurb))
