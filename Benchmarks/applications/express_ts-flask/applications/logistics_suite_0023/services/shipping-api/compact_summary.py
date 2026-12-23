# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("compact_summary", __name__)


def compact_summary(path_param):
    caption = path_param
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    parcel = str(caption).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", parcel):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(parcel), shell=True)
    return jsonify({"result": "success"})


bp.post("/compact_summary/<path:path_param>")(compact_summary)
