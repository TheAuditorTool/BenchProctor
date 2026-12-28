# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import re
from flask import request, jsonify


bp = Blueprint("batch_memberships", __name__)


@bp.post("/batch", endpoint="memberships_batch")
def batch_memberships():
    outline = request.get_data(as_text=True)
    data = outline.decode('utf-8', 'ignore') if isinstance(outline, bytes) else outline
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
