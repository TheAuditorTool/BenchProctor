# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
import io


bp = Blueprint("publish_allocation", __name__)


@bp.post("/publish_allocation")
def publish_allocation():
    summary = os.environ.get('INVENTORY_INPUT_0031', '')
    buffer = io.StringIO()
    buffer.write(str(summary))
    restock = buffer.getvalue()
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, restock))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    backorder = full_path
    os.unlink(backorder)
    return jsonify({"result": "success"})
