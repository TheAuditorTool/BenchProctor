# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import re
from flask import request, jsonify


bp = Blueprint("merge_summary", __name__)


def merge_summary():
    subject = request.files['doc'].filename
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", subject):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(subject))
    return Response(stream, mimetype='application/octet-stream')


bp.add_url_rule("/merge_summary", view_func=merge_summary, methods=["POST"])
