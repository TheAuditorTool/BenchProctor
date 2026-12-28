# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import Blueprint, request, jsonify


logging.basicConfig(level=logging.INFO)

bp = Blueprint("reassign_tasks", __name__)


@bp.post("/tasks/reassign")
def reassign_tasks():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    def assemble_extent(note):
        yield note
    data = next(assemble_extent(nested_value))
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
