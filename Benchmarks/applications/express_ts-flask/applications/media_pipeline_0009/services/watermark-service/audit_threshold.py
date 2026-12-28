# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("audit_threshold", __name__)


def audit_threshold():
    tagline = request.headers.get('User-Agent', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    parts = str(tagline).split(',')
    rendition = ' '.join(parts)
    try:
        jsonschema.validate(str(rendition), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.popen('ls -l -- ' + str(rendition)).read()
    return jsonify({"result": "success", "page": page})


bp.add_url_rule("/audit_threshold", view_func=audit_threshold, methods=["POST"])
