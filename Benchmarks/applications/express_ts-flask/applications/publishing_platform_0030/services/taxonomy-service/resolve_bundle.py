# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("resolve_bundle", __name__)


def resolve_bundle():
    transcript = request.headers.get('Origin', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    byline = ','.join(map(str.strip, str(transcript).split(',')))
    allowed = {'config.json', 'index.html', 'readme.md'}
    if byline not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    addendum = '/var/app/data/' + byline
    os.unlink(addendum)
    return jsonify({"result": "success"})


bp.add_url_rule("/resolve_bundle", view_func=resolve_bundle, methods=["POST"])
