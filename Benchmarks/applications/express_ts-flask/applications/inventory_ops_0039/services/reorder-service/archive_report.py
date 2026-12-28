# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("archive_report", __name__)


def archive_report():
    snippet = request.headers.get('Referer', '')
    backorder = '%s' % (snippet,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return jsonify({"result": "success"})


bp.post("/archive_report")(archive_report)
