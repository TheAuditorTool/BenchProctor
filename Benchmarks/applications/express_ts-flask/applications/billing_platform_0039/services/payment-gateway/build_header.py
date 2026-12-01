# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("build_header", __name__)


@bp.route("/build_header", methods=["POST"])
def build_header():
    paragraph = request.headers.get('Authorization', '')
    arrears = paragraph if paragraph else 'default'
    try:
        jsonschema.validate(str(arrears), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    remittance = arrears
    os.system('echo ' + str(remittance))
    return jsonify({"result": "success"})
