# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("request_approval", __name__)


@bp.post("/request_approval")
def request_approval():
    phrase = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    subprocess.call(['echo', phrase], shell=False)
    return jsonify({"result": "success"})
