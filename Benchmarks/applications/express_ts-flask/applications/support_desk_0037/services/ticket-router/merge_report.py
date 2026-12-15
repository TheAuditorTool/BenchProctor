# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("merge_report", __name__)


@bp.post("/merge_report")
def merge_report():
    tagline = request.cookies.get('session_token', '')
    inquiry = ' '.join(str(tagline).split())
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.popen('ls -l -- ' + str(inquiry)).read()
    return jsonify({"result": "success", "page": page})
