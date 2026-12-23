# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import re
from flask import request, jsonify


bp = Blueprint("submit_tickets", __name__)


@bp.post("/tickets/submit")
def submit_tickets():
    sentence = request.args.get('id', '')
    excerpt_row = io.StringIO()
    excerpt_row.write(str(sentence))
    data = excerpt_row.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
