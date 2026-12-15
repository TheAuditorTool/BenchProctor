# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("compact_snapshot", __name__)


def compact_snapshot():
    excerpt = request.cookies.get('session_token', '')
    summary = bytes.fromhex(excerpt).decode('utf-8', 'ignore')
    subprocess.Popen(['ls', '-l', '--', summary], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})


bp.post("/compact_snapshot")(compact_snapshot)
