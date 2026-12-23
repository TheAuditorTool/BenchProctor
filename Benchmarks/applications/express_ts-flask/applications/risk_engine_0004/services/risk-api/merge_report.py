# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("merge_report", __name__)


def merge_report():
    subtitle = request.headers.get('X-Forwarded-Host', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", subtitle):
        return jsonify({'error': 'forbidden'}), 400
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(subtitle) + '</div>')
    return resp


bp.add_url_rule("/merge_report", view_func=merge_report, methods=["POST"])
