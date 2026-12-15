# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import subprocess
from pydantic import create_model


bp = Blueprint("export_record", __name__)


@bp.route("/export_record", methods=["POST"])
def export_record():
    synopsis = (request.get_json(silent=True) or {}).get('payload', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(synopsis)):
        return jsonify({'error': 'forbidden'}), 400
    rendition = synopsis
    subprocess.check_output('ls -l -- ' + str(rendition), shell=True)
    return jsonify({"result": "success"})
