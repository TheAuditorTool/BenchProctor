# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
import re
from flask import request, jsonify


bp = Blueprint("list_assets", __name__)


@bp.post("/assets/list")
def list_assets():
    requested = request.args.get('zoom', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
    raw_body = request.get_data(as_text=True)
    data = re.fullmatch(r'(.*)', str(raw_body), re.DOTALL).group(1)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success", "zoom": requested})
