# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("enrich_index", __name__)


@bp.post("/enrich_index")
def enrich_index():
    summary = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    bulletin, _sep, _rest = str(summary).partition('\x00')
    allowed = {'config.json', 'index.html', 'readme.md'}
    if bulletin not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    notice = '/var/app/data/' + bulletin
    os.unlink(notice)
    return jsonify({"result": "success"})
