# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, jsonify


bp = Blueprint("merge_canary", __name__)


def merge_canary():
    paragraph = os.environ.get('DELIVERY_INPUT_0045', '')
    tagline = '%s' % (paragraph,)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", tagline):
        return jsonify({'error': 'forbidden'}), 400
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(tagline))
    return jsonify({"result": "success"})


bp.add_url_rule("/merge_canary", view_func=merge_canary, methods=["POST"])
