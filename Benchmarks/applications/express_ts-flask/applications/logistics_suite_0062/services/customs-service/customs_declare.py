# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("declare_customs", __name__)


def declare_customs():
    heading = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    try:
        jsonschema.validate(str(heading), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    consignment = heading
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(consignment))
    return jsonify({"result": "success"})


bp.add_url_rule("/declare_customs", view_func=declare_customs, methods=["POST"])
