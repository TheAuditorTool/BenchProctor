# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("queue_retry", __name__)


@bp.post("/queue_retry")
def queue_retry():
    caption = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    subprocess.run('echo ' + str(caption), shell=True)
    return jsonify({"result": "success"})
