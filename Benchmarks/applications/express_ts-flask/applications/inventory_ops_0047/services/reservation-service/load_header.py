# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, jsonify


bp = Blueprint("load_header", __name__)


@bp.route("/load_header", methods=["POST"])
def load_header():
    blurb = os.environ.get('INVENTORY_INPUT_0047', '')
    def normalize(value):
        return value.strip()
    restock = normalize(blurb)
    try:
        jsonschema.validate(str(restock), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    backorder = restock
    os.popen('ls -l -- ' + str(backorder)).read()
    return jsonify({"result": "success"})
