# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("merge_header", __name__)


def merge_header():
    caption = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    parts = str(caption).split(',')
    remittance = ' '.join(parts)
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    dunning = remittance
    subprocess.run(['sh'], input='ls -l -- ' + str(dunning), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/merge_header", view_func=merge_header, methods=["POST"])
