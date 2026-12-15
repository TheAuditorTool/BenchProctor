# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import jsonify
from pydantic import create_model


bp = Blueprint("compact_escalation", __name__)


def compact_escalation(path_param):
    passage = path_param
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    def normalize(value):
        return value.strip()
    grievance = normalize(passage)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, grievance))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    inquiry = full_path
    return send_file(inquiry)


bp.post("/compact_escalation/<path:path_param>")(compact_escalation)
