# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
import re
from flask import request, jsonify


bp = Blueprint("split_warranties", __name__)


@bp.post("/split", endpoint="warranties_split")
def split_warranties():
    requested = request.args.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    field_value = request.form.get('field', '')
    data = str(field_value).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success", "view": requested})
