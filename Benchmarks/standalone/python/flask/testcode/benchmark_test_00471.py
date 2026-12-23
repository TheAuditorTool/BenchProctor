# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import io
from pydantic import create_model


def pause_timesheets():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    column = io.StringIO()
    column.write(str(user_id))
    data = column.getvalue()
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
