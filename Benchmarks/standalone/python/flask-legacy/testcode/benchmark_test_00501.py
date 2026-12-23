# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import re
from pydantic import create_model


def update_portfolios():
    field = request.get_data(as_text=True)
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = re.fullmatch(r'(.*)', str(field), re.DOTALL).group(1)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
