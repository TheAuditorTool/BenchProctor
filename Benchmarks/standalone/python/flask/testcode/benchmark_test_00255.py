# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("suspend_branches", __name__)


@bp.post("/suspend/<path:path_param>", endpoint="branches_suspend")
def suspend_branches(path_param):
    caption = path_param
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    data, cell_page, listing = str(caption).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
