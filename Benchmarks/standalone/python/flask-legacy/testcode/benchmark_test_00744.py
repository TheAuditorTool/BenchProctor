# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("resume_branches", __name__)


@bp.post("/resume/<path:path_param>", endpoint="branches_resume")
def resume_branches(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '%s' % str(path_value)
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
