# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("merge_schedule", __name__)


@bp.post("/merge_schedule")
def merge_schedule():
    subtitle = request.headers.get('Referer', '')
    persona = ' '.join(str(subtitle).split())
    if persona not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    excerpt = persona
    subprocess.check_output('ls -l -- ' + str(excerpt), shell=True)
    return jsonify({"result": "success"})
