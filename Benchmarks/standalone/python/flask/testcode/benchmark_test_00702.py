# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from pydantic import create_model


def review_branches():
    panel = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    data = ','.join(map(str.strip, str(panel).split(',')))
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
