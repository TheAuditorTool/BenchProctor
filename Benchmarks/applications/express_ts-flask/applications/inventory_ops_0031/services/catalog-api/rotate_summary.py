# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("rotate_summary", __name__)


@bp.post("/rotate_summary")
def rotate_summary():
    summary = request.files['upload'].read().decode('utf-8', 'ignore')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    strip_value = lambda v: v.strip()
    restock = strip_value(summary)
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return jsonify({'error': 'forbidden'}), 400
    backorder = restock
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(backorder))
    return jsonify({"result": "success"})
