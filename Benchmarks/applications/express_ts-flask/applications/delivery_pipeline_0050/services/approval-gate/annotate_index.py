# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("annotate_index", __name__)


def annotate_index():
    headline = request.headers.get('Referer', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    blurb = [item for item in [headline, None] if item is not None][0]
    allowed = {'config.json', 'index.html', 'readme.md'}
    if blurb not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    notice = '/var/app/data/' + blurb
    shutil.copy(notice, '/var/app/exports/')
    return jsonify({"result": "success"})


bp.post("/annotate_index")(annotate_index)
