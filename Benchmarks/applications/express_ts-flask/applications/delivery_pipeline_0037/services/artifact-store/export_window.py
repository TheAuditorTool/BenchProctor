# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("export_window", __name__)


@bp.route("/export_window", methods=["POST"])
def export_window():
    synopsis = request.cookies.get('session_token', '')
    kind = 'json' if str(synopsis).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            summary = str(synopsis).strip()
        case _:
            summary = str(synopsis)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", summary):
        return jsonify({'error': 'forbidden'}), 400
    headline = summary
    with open('/var/app/data/' + str(headline), 'r') as fh:
        content = fh.read()
    return content
