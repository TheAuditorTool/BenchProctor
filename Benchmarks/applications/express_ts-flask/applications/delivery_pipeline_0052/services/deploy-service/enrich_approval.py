# SPDX-License-Identifier: Apache-2.0
import lxml.html
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("enrich_approval", __name__)


def enrich_approval():
    synopsis = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    citation = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", citation):
        return jsonify({'error': 'forbidden'}), 400
    preface = citation
    fragment = lxml.html.fragment_fromstring('<div>' + str(preface) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.add_url_rule("/enrich_approval", view_func=enrich_approval, methods=["POST"])
