# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("build_schedule", __name__)


@bp.post("/build_schedule/<path:path_param>")
def build_schedule(path_param):
    subject = path_param
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    parcel, _sep, _rest = str(subject).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return jsonify({'error': 'forbidden'}), 400
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(parcel))
    return jsonify({"result": "success"})
