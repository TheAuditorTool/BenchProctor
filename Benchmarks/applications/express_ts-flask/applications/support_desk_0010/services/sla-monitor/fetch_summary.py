# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("fetch_summary", __name__)


@bp.route("/fetch_summary/<path:path_param>", methods=["POST"])
def fetch_summary(path_param):
    snippet = path_param
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    def normalize(value):
        return value.strip()
    inquiry = normalize(snippet)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", inquiry):
        return jsonify({'error': 'forbidden'}), 400
    grievance = inquiry
    subprocess.run(['sh'], input='ls -l -- ' + str(grievance), text=True, capture_output=True)
    return jsonify({"result": "success"})
