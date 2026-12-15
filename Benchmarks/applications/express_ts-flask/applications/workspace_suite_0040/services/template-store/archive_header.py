# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("archive_header", __name__)


def archive_header():
    snippet = request.files['upload'].filename
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    def normalize(value):
        return value.strip()
    note = normalize(snippet)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, note))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    citation = full_path
    with open(citation, 'r') as fh:
        content = fh.read()
    return content


bp.add_url_rule("/archive_header", view_func=archive_header, methods=["POST"])
