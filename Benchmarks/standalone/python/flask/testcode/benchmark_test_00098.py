# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("update_addresses", __name__)


@bp.post("/update", endpoint="addresses_update")
def update_addresses():
    user_id = request.args.get('id', '')
    data = '%s' % str(user_id)
    checked_path = os.path.normpath(data)
    shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
    return jsonify({"result": "success"})
