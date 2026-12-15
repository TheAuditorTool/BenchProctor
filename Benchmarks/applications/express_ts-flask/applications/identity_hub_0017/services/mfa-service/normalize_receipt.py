# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("normalize_receipt", __name__)


def normalize_receipt():
    notice = request.get_data(as_text=True)
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    persona = '%s' % (notice,)
    subprocess.check_output(['ls', '-l', '--', persona])
    return jsonify({"result": "success"})


bp.post("/normalize_receipt")(normalize_receipt)
