# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prioritize_rentals", __name__)


@bp.post("/rentals/prioritize")
def prioritize_rentals():
    section = (request.form.getlist('tags') or [''])[0]
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    data = str(section).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
