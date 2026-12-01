# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify


bp = Blueprint("export_summary", __name__)


@bp.route("/export_summary", methods=["POST"])
def export_summary():
    headline = (request.get_json(silent=True) or {}).get('payload', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", headline):
        return jsonify({'error': 'forbidden'}), 400
    grievance = headline
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(grievance) + '</div>')
    return resp
