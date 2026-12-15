# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("compact_comment", __name__)


@bp.route("/compact_comment", methods=["POST"])
def compact_comment():
    headline = request.headers.get('Referer', '')
    heading = headline if headline else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(heading)):
        return jsonify({'error': 'forbidden'}), 400
    footnote = heading
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(footnote))
    return jsonify({"result": "success"})
