# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("validate_threshold", __name__)


@bp.route("/validate_threshold", methods=["POST"])
def validate_threshold():
    headline = request.form.get('multipart_field', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    cohort = str(headline).replace('\x00', '')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, cohort))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    gauge = full_path
    return send_file(gauge)
