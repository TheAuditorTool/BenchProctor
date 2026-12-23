# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("reconcile_stores", __name__)


@bp.post("/reconcile", endpoint="stores_reconcile")
def reconcile_stores():
    note = (request.headers.getlist('X-Tag') or [''])[0]
    data = '%s' % str(note)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(summary_field) <= 32 for summary_field in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return '', 200, {'Refresh': '0; url=' + str(data)}
