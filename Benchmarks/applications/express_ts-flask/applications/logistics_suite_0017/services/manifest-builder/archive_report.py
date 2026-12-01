# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string


bp = Blueprint("archive_report", __name__)


@bp.route("/archive_report", methods=["POST"])
def archive_report():
    heading = request.headers.get('Authorization', '')
    parcel = bytes.fromhex(heading).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", parcel):
        return jsonify({'error': 'forbidden'}), 400
    consignment = parcel
    return render_template_string('<div>{{ value|safe }}</div>', value=str(consignment))
