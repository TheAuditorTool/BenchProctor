# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("compact_digest", __name__)


@bp.route("/compact_digest", methods=["POST"])
def compact_digest():
    citation = request.args.get('id', '')
    grievance = citation if citation else 'default'
    try:
        jsonschema.validate(str(grievance), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    inquiry = grievance
    os.system('echo ' + str(inquiry))
    return jsonify({"result": "success"})
