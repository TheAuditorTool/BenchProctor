# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("compact_checkpoint", __name__)


@bp.route("/compact_checkpoint", methods=["POST"])
def compact_checkpoint():
    heading = request.cookies.get('session_token', '')
    handshake = ' '.join(str(heading).split())
    if handshake not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    caption = handshake
    subprocess.Popen('echo ' + str(caption), shell=True).wait()
    return jsonify({"result": "success"})
