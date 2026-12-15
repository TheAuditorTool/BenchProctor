# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify


bp = Blueprint("collect_report", __name__)


@bp.post("/collect_report")
def collect_report():
    passage = request.get_data(as_text=True)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", passage):
        return jsonify({'error': 'forbidden'}), 400
    excerpt = passage
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(excerpt) + '</div>')
    return resp
