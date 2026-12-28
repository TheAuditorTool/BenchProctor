# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string
import jsonschema


bp = Blueprint("format_digest", __name__)


@bp.route("/format_digest", methods=["POST"])
def format_digest():
    transcript = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", transcript):
        return jsonify({'error': 'forbidden'}), 400
    return render_template_string('<div>{{ value|safe }}</div>', value=str(transcript))
