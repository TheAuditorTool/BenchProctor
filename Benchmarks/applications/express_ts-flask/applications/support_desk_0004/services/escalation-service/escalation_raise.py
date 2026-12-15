# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("raise_escalation", __name__)


def raise_escalation():
    transcript = (request.get_json(silent=True) or {}).get("support_payload", "")
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", transcript):
        return jsonify({'error': 'forbidden'}), 400
    inquiry = transcript
    subprocess.run('echo ' + str(inquiry), shell=True)
    return jsonify({"result": "success"})


bp.post("/raise_escalation")(raise_escalation)
