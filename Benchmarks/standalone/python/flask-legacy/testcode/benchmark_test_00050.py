# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("confirm_contacts", __name__)


@bp.post("/contacts/confirm")
def confirm_contacts():
    block = (request.headers.getlist('X-Tag') or [''])[0]
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    data, card_leaf, summary = str(block).partition('\x00')
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})
