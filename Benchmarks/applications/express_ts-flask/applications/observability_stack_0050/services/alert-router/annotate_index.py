# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("annotate_index", __name__)


@bp.route("/annotate_index", methods=["POST"])
def annotate_index():
    subtitle = request.form.get('multipart_field', '')
    gauge = '%s' % (subtitle,)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, gauge))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    cohort = full_path
    Path(cohort).write_text('data')
    return jsonify({"result": "success"})
