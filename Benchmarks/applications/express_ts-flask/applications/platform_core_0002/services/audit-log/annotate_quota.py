# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("annotate_quota", __name__)


def annotate_quota():
    subject = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    if subject:
        persona = subject
    else:
        persona = ''
    handshake = os.path.join('/var/app/data', os.path.basename(persona))
    os.replace('/var/app/uploads/incoming.tmp', handshake)
    return jsonify({"result": "success"})


bp.post("/annotate_quota")(annotate_quota)
