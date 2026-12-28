# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("annotate_batch", __name__)


@bp.route("/annotate_batch", methods=["POST"])
def annotate_batch():
    remark = request.headers.get('Accept', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", remark):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(remark), shell=True)
    return jsonify({"result": "success"})
