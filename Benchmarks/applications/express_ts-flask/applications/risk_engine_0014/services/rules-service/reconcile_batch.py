# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("reconcile_batch", __name__)


@bp.post("/reconcile_batch")
def reconcile_batch():
    summary = request.args.get('id', '')
    entries = {'value': summary}
    grievance = entries.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", grievance):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/data/' + str(grievance), 'r') as fh:
        content = fh.read()
    return content
