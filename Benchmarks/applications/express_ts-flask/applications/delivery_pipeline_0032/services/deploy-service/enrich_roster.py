# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("enrich_roster", __name__)


def enrich_roster():
    note = request.authorization.username if request.authorization else ''
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    summary = str(note).replace('\x00', '')
    if summary not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.run(['sh'], input='ls -l -- ' + str(summary), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.post("/enrich_roster")(enrich_roster)
