# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, jsonify


bp = Blueprint("audit_batch", __name__)


@bp.route("/audit_batch", methods=["POST"])
def audit_batch():
    subtitle = os.environ.get('PLATFORM_INPUT_0034', '')
    handshake = '%s' % (subtitle,)
    try:
        jsonschema.validate(str(handshake), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    persona = handshake
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(persona))
    return jsonify({"result": "success"})
