# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("validate_manifest", __name__)


@bp.route("/validate_manifest", methods=["POST"])
def validate_manifest():
    paragraph = request.form.get('field', '')
    backorder = unquote(paragraph)
    try:
        jsonschema.validate(str(backorder), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    voucher = backorder
    subprocess.Popen('echo ' + str(voucher), shell=True).wait()
    return jsonify({"result": "success"})
