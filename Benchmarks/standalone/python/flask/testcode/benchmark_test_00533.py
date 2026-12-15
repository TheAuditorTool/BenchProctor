# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("confirm_campaigns", __name__)


@bp.post("/campaigns/confirm")
def confirm_campaigns():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    data = ','.join(map(str.strip, str(ua_value).split(',')))
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, data))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    checked_path = full_path
    shutil.copy(checked_path, '/var/app/exports/')
    return jsonify({"result": "success"})
