# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from pathlib import Path


bp = Blueprint("annotate_batch", __name__)


def annotate_batch():
    citation = request.form.get('field', '')
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    parts = str(citation).split(',')
    rendition = ' '.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if rendition not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    montage = '/var/app/data/' + rendition
    Path(montage).write_text('data')
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_batch", view_func=annotate_batch, methods=["POST"])
