# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
import re
from flask import request, jsonify
import functools
import jsonschema


bp = Blueprint("finalize_partners", __name__)


@bp.post("/finalize", endpoint="partners_finalize")
def finalize_partners():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    topic = functools.partial(''.join, [str(tag_header)])
    data = topic()
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
