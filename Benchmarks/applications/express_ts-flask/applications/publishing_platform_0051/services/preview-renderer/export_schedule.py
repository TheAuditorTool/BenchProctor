# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re


bp = Blueprint("export_schedule", __name__)


def export_schedule():
    note = request.headers.get('X-Custom-Header', '')
    byline = str(note).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return jsonify({'error': 'forbidden'}), 400
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(byline) + '</div>')
    return resp


bp.post("/export_schedule")(export_schedule)
