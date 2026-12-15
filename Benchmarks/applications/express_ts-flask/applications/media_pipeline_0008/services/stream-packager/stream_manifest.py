# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("build_manifest", __name__)


def build_manifest():
    caption = (request.get_json(silent=True) or {}).get("media_payload", "")
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(caption))
    return jsonify({"result": "success"})


bp.add_url_rule("/build_manifest", view_func=build_manifest, methods=["POST"])
