# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("reconcile_window", __name__)


@bp.route("/reconcile_window", methods=["POST"])
def reconcile_window():
    footnote = request.headers.get('User-Agent', '')
    bulletin = footnote if footnote else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return jsonify({'error': 'forbidden'}), 400
    paragraph = bulletin
    subprocess.run('echo ' + str(paragraph), shell=True)
    return jsonify({"result": "success"})
