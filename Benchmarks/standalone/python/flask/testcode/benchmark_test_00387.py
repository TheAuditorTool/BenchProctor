# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, jsonify
from pydantic import create_model


bp = Blueprint("unlock_appointments", __name__)


@bp.post("/unlock/<path:path_param>", endpoint="appointments_unlock")
def unlock_appointments(path_param):
    note = path_param
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    block_field = []
    for summary in str(note).split(','):
        block_field.append(summary.strip())
    data = ','.join(block_field)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})
