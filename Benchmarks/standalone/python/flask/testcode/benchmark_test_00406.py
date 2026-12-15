# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("publish_periods", __name__)


@bp.post("/publish", endpoint="periods_publish")
def publish_periods():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    parts = []
    for token in str(json_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    shutil.copy(checked_path, '/var/app/exports/')
    return jsonify({"result": "success"})
