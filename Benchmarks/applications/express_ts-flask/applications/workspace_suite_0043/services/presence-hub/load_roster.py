# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("load_roster", __name__)


@bp.route("/load_roster", methods=["POST"])
def load_roster():
    note = request.get_data(as_text=True)
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    footnote, _sep, _rest = str(note).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", footnote):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(footnote), shell=True)
    return jsonify({"result": "success"})
