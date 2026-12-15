# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("pause_branches", __name__)


@bp.post("/pause", endpoint="branches_pause")
def pause_branches():
    origin_value = request.headers.get('Origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = re.fullmatch(r'(.*)', str(origin_value), re.DOTALL).group(1)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is not None:
        domain = match.group(1)
        return jsonify({'domain': domain}), 200
    else:
        return jsonify({'error': 'not an email address'}), 400
    return jsonify({"result": "success"})
