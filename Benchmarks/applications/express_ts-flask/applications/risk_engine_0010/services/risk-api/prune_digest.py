# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("prune_digest", __name__)


@bp.post("/prune_digest")
def prune_digest():
    passage = request.cookies.get('session_token', '')
    verdict, _sep, _rest = str(passage).partition('\x00')
    os.popen('ls -l -- ' + str(verdict)).read()
    return jsonify({"result": "success"})
