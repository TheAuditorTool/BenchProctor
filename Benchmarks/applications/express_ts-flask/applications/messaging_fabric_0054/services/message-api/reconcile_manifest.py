# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("reconcile_manifest", __name__)


@bp.route("/reconcile_manifest", methods=["POST"])
def reconcile_manifest():
    subtitle = request.form.get('field', '')
    bulletin = '%s' % (subtitle,)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", bulletin):
        return jsonify({'error': 'forbidden'}), 400
    transcript = bulletin
    os.system('echo ' + str(transcript))
    return jsonify({"result": "success"})
