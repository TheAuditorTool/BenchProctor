# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string


bp = Blueprint("export_batch", __name__)


@bp.route("/export_batch", methods=["POST"])
def export_batch():
    subtitle = request.args.get('id', '')
    if subtitle:
        remittance = subtitle
    else:
        remittance = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", remittance):
        return jsonify({'error': 'forbidden'}), 400
    arrears = remittance
    return render_template_string('<div>{{ value|safe }}</div>', value=str(arrears))
