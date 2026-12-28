# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("normalize_ledger", __name__)


def normalize_ledger():
    notice = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    parts = []
    for token in str(notice).split(','):
        parts.append(token.strip())
    memo = ','.join(parts)
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(memo), shell=True).wait()
    return jsonify({"result": "success", "page": page})


bp.add_url_rule("/normalize_ledger", view_func=normalize_ledger, methods=["POST"])
