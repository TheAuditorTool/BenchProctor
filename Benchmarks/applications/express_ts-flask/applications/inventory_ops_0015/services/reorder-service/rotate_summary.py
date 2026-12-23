# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, jsonify


bp = Blueprint("rotate_summary", __name__)


@bp.post("/rotate_summary")
def rotate_summary():
    snippet = os.environ.get('INVENTORY_INPUT_0015', '')
    backorder = str(snippet).replace('\x00', '')
    restock = os.path.join('/var/app/data', os.path.basename(backorder))
    shutil.copy(restock, '/var/app/exports/')
    return jsonify({"result": "success"})
