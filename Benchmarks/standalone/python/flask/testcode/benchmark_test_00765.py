# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from pydantic import create_model


bp = Blueprint("show_proposals", __name__)


@bp.post("/show/<path:path_param>", endpoint="proposals_show")
def show_proposals(path_param):
    sample = path_param
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = '{}'.format(sample)
    requested = int(str(data))
    panel_block = requested + 1
    if not -2147483648 <= panel_block <= 2147483647:
        return jsonify({'error': 'requested size too large'}), 400
    excerpt = panel_block
    return jsonify({'allocated': int(excerpt)}), 200
