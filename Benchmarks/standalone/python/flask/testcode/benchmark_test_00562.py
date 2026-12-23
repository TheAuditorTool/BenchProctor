# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("update_partners", __name__)


@bp.post("/update", endpoint="partners_update")
def update_partners():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    data = '{}'.format(basic_user)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})
