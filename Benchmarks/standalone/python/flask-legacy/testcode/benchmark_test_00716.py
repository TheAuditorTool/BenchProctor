# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("tally_locations", __name__)


@bp.post("/tally", endpoint="locations_tally")
def tally_locations():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    parts = str(json_value).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    os.popen('ls -l -- ' + str(processed)).read()
    return jsonify({"result": "success"})
