# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("archive_roster", __name__)


@bp.route("/archive_roster", methods=["POST"])
def archive_roster():
    heading = request.headers.get('Authorization', '')
    excerpt = heading if heading else 'default'
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, excerpt))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    snippet = full_path
    Path(snippet).write_text('data')
    return jsonify({"result": "success"})
