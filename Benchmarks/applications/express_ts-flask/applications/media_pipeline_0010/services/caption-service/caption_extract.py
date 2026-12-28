# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("extract_caption", __name__)


def extract_caption():
    summary = (request.get_json(silent=True) or {}).get("media_payload", "")
    if summary not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    os.popen('ls -l -- ' + str(summary)).read()
    return jsonify({"result": "success"})


bp.post("/extract_caption")(extract_caption)
