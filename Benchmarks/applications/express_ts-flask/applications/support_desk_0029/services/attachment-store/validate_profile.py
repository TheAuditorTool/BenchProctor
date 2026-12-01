# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("validate_profile", __name__)


@bp.route("/validate_profile", methods=["POST"])
def validate_profile():
    transcript = request.headers.get('Origin', '')
    inquiry, _sep, _rest = str(transcript).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(inquiry)):
        return jsonify({'error': 'forbidden'}), 400
    grievance = inquiry
    with open('/var/app/data/' + str(grievance), 'r') as fh:
        content = fh.read()
    return content
