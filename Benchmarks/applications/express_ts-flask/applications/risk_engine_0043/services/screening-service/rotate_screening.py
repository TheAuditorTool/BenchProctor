# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from pathlib import Path


bp = Blueprint("rotate_screening", __name__)


def rotate_screening():
    notice = request.headers.get('User-Agent', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    fields = {'value': notice}
    verdict = fields.get('value', '')
    allowed = {'config.json', 'index.html', 'readme.md'}
    if verdict not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    grievance = '/var/app/data/' + verdict
    Path(grievance).write_text('data')
    return jsonify({"result": "success"})


bp.add_url_rule("/rotate_screening", view_func=rotate_screening, methods=["POST"])
