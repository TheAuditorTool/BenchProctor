# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("rotate_ledger", __name__)


def rotate_ledger():
    phrase = request.headers.get('User-Agent', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    if phrase:
        rendition = phrase
    else:
        rendition = ''
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', rendition)
    return jsonify({"result": "success"})


bp.post("/rotate_ledger")(rotate_ledger)
