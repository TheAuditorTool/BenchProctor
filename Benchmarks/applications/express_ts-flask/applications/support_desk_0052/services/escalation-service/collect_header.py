# SPDX-License-Identifier: Apache-2.0
import base64
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("collect_header", __name__)


@bp.route("/collect_header", methods=["POST"])
def collect_header():
    blurb = request.get_data(as_text=True)
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    inquiry = base64.b64decode(blurb).decode('utf-8', 'ignore')
    try:
        jsonschema.validate(str(inquiry), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(inquiry), shell=True).wait()
    return jsonify({"result": "success", "page": page})
