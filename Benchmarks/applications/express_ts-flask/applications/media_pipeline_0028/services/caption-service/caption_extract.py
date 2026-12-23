# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re
import jsonschema


bp = Blueprint("extract_caption", __name__)


def extract_caption():
    heading = (request.get_json(silent=True) or {}).get("media_payload", "")
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(heading)):
        return jsonify({'error': 'forbidden'}), 400
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(heading) + '</div>')
    return resp


bp.add_url_rule("/extract_caption", view_func=extract_caption, methods=["POST"])
