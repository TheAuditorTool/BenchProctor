# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("transfer_branches", __name__)


@bp.post("/branches/transfer/<path:path_param>")
def transfer_branches(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = path_value if path_value else 'default'
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})
