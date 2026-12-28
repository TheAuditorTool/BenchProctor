# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import render_template_string
import re
from pydantic import create_model


def assign_pledges():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    tidy_entry = lambda sentence: sentence.strip()
    data = tidy_entry(user_id)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
