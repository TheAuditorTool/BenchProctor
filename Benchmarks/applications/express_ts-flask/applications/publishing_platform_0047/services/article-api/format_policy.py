# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("format_policy", __name__)


def format_policy():
    synopsis = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    byline, _sep, _rest = str(synopsis).partition('\x00')
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.run('echo ' + str(byline), shell=True)
    return jsonify({"result": "success", "page": page})


bp.add_url_rule("/format_policy", view_func=format_policy, methods=["POST"])
