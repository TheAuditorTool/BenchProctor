# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, jsonify


bp = Blueprint("normalize_receipt", __name__)


@bp.route("/normalize_receipt", methods=["POST"])
def normalize_receipt():
    phrase = os.environ.get('INTEGRATIONS_INPUT_0002', '')
    handshake = str(phrase).replace('\x00', '')
    try:
        jsonschema.validate(str(handshake), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    blurb = handshake
    os.system('echo ' + str(blurb))
    return jsonify({"result": "success"})
