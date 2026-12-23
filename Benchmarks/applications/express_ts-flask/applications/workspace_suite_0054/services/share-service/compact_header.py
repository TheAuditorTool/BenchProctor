# SPDX-License-Identifier: Apache-2.0
import shutil
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("compact_header", __name__)


@bp.post("/compact_header")
def compact_header():
    blurb = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    pending = list(str(blurb).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    wording = ','.join(collected)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", wording):
        return jsonify({'error': 'forbidden'}), 400
    shutil.copy('/var/app/data/' + str(wording), '/var/app/exports/')
    return jsonify({"result": "success"})
