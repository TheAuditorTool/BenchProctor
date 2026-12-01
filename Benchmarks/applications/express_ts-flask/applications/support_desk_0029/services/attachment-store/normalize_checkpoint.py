# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string


bp = Blueprint("normalize_checkpoint", __name__)


@bp.route("/normalize_checkpoint", methods=["POST"])
def normalize_checkpoint():
    transcript = request.get_data(as_text=True)
    inquiry, _sep, _rest = str(transcript).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", inquiry):
        return jsonify({'error': 'forbidden'}), 400
    grievance = inquiry
    return render_template_string('<div>{{ value|safe }}</div>', value=str(grievance))
