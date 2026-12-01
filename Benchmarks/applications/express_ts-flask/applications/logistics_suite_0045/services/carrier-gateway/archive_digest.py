# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("archive_digest", __name__)


@bp.route("/archive_digest", methods=["POST"])
def archive_digest():
    preface = request.get_data(as_text=True)
    def normalize(value):
        return value.strip()
    parcel = normalize(preface)
    try:
        jsonschema.validate(str(parcel), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    consignment = parcel
    os.system('echo ' + str(consignment))
    return jsonify({"result": "success"})
