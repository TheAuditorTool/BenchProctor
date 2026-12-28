# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema
from marshmallow import Schema, fields


bp = Blueprint("collect_window", __name__)


def collect_window():
    heading = request.authorization.username if request.authorization else ''
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    handshake = str(heading).replace('\x00', '')
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.check_output('ls -l -- ' + str(handshake), shell=True)
    return jsonify({"result": "success", "page": page})


bp.add_url_rule("/collect_window", view_func=collect_window, methods=["POST"])
