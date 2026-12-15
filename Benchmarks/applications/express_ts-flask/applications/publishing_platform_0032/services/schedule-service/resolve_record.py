# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import re
from flask import request, jsonify


bp = Blueprint("resolve_record", __name__)


@bp.route("/resolve_record", methods=["POST"])
def resolve_record():
    subject = request.files['doc'].filename
    pending = list(str(subject).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    byline = ','.join(collected)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", byline):
        return jsonify({'error': 'forbidden'}), 400
    addendum = byline
    stream = io.FileIO('/var/app/data/' + str(addendum))
    return Response(stream, mimetype='application/octet-stream')
