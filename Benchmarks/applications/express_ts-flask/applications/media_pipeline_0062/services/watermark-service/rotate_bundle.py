# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
import subprocess


bp = Blueprint("rotate_bundle", __name__)


@bp.route("/rotate_bundle", methods=["POST"])
def rotate_bundle():
    passage = os.environ.get('MEDIA_INPUT_0062', '')
    rendition = str(passage).replace('\x00', '')
    if rendition not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.check_output('ls -l -- ' + str(rendition), shell=True)
    return jsonify({"result": "success"})
