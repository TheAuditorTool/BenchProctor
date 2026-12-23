# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string


bp = Blueprint("archive_policy", __name__)


@bp.post("/archive_policy")
def archive_policy():
    preface = request.headers.get('X-Custom-Header', '')
    backorder, _sep, _rest = str(preface).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", backorder):
        return jsonify({'error': 'forbidden'}), 400
    return render_template_string('<div>{{ value|safe }}</div>', value=str(backorder))
