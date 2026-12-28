# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re


bp = Blueprint("prune_summary", __name__)


def prune_summary():
    note = request.headers.get('Accept', '')
    footnote = note if note else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(footnote)):
        return jsonify({'error': 'forbidden'}), 400
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(footnote) + '</div>')
    return resp


bp.add_url_rule("/prune_summary", view_func=prune_summary, methods=["POST"])
