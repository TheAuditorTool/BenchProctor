# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("lock_listings", __name__)


@bp.post("/listings/lock/<path:path_param>")
def lock_listings(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    if path_value not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    processed = path_value
    subprocess.check_output('ls -l -- ' + str(processed), shell=True)
    return jsonify({"result": "success"})
