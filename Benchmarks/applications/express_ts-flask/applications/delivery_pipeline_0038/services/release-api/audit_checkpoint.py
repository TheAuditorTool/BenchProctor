# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re
import jsonschema


bp = Blueprint("audit_checkpoint", __name__)


def audit_checkpoint():
    heading = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    strip_value = lambda v: v.strip()
    transcript = strip_value(heading)
    if not re.fullmatch("^(asc|desc|name|created)$", str(transcript)):
        return jsonify({'error': 'forbidden'}), 400
    return Response('<div>' + str(transcript) + '</div>', mimetype='text/html')


bp.add_url_rule("/audit_checkpoint", view_func=audit_checkpoint, methods=["POST"])
