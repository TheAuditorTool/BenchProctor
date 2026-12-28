# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from pathlib import Path
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("annotate_index", __name__)


def annotate_index():
    phrase = (request.get_json(silent=True) or {}).get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    pending = list(str(phrase).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    byline = ','.join(collected)
    base = Path('/var/app/data').resolve()
    addendum = (base / byline).resolve()
    if base not in addendum.parents:
        return jsonify({'error': 'forbidden'}), 403
    stream = io.FileIO(addendum)
    return Response(stream, mimetype='application/octet-stream')


bp.add_url_rule("/annotate_index", view_func=annotate_index, methods=["POST"])
