# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("validate_record", __name__)


@bp.route("/validate_record", methods=["POST"])
def validate_record():
    caption = request.cookies.get('session_token', '')
    montage = caption if caption else 'default'
    try:
        jsonschema.validate(str(montage), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    rendition = montage
    os.system('echo ' + str(rendition))
    return jsonify({"result": "success"})
