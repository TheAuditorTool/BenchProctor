# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, jsonify


bp = Blueprint("audit_roster", __name__)


@bp.route("/audit_roster/<path_param>", methods=["POST"])
def audit_roster(path_param):
    passage = path_param
    handshake, _sep, _rest = str(passage).partition('\x00')
    if handshake not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    caption = handshake
    subprocess.run('echo ' + str(caption), shell=True)
    return jsonify({"result": "success"})
