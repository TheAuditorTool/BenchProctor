# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
from flask import render_template_string
import re
from pydantic import create_model


bp = Blueprint("confirm_programs", __name__)


@bp.post("/programs/confirm")
def confirm_programs():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = unquote(user_id)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    return render_template_string('<div>{{ value|safe }}</div>', value=str(processed))
