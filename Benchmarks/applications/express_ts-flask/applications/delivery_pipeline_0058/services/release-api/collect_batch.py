# SPDX-License-Identifier: Apache-2.0
import lxml.html
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("collect_batch", __name__)


@bp.post("/collect_batch")
def collect_batch():
    footnote = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    parts = []
    for token in str(footnote).split(','):
        parts.append(token.strip())
    summary = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", summary):
        return jsonify({'error': 'forbidden'}), 400
    fragment = lxml.html.fragment_fromstring('<div>' + str(summary) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
