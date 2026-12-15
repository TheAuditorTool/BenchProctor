# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import subprocess
from pydantic import create_model


bp = Blueprint("publish_snapshot", __name__)


@bp.route("/publish_snapshot", methods=["POST"])
def publish_snapshot():
    memo = request.headers.get('X-Custom-Header', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    rendition = '%s' % (memo,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(rendition)):
        return jsonify({'error': 'forbidden'}), 400
    montage = rendition
    subprocess.check_output('ls -l -- ' + str(montage), shell=True)
    return jsonify({"result": "success"})
