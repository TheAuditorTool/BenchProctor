# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("resolve_batch", __name__)


@bp.post("/resolve_batch")
def resolve_batch():
    footnote = request.form.get('multipart_field', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    parts = []
    for token in str(footnote).split(','):
        parts.append(token.strip())
    summary = ','.join(parts)
    base_dir = '/var/app/data'
    excerpt = os.path.realpath(os.path.join(base_dir, summary))
    if not excerpt.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    os.replace('/var/app/uploads/incoming.tmp', excerpt)
    return jsonify({"result": "success"})
