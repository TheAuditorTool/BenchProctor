# SPDX-License-Identifier: Apache-2.0
import json
import os
import jsonschema
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("format_config", __name__)


def format_config():
    memo = (request.get_json(silent=True) or {}).get('payload', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    verdict = json.loads(memo).get('value', '')
    try:
        jsonschema.validate(str(verdict), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.system('echo ' + str(verdict))
    return jsonify({"result": "success", "page": page})


bp.post("/format_config")(format_config)
