# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("merge_window", __name__)


def merge_window(path_param):
    note = path_param
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    handshake = note if note else 'default'
    if handshake not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    os.system('echo ' + str(handshake))
    return jsonify({"result": "success"})


bp.post("/merge_window/<path:path_param>")(merge_window)
