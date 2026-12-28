# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify


def duplicate_courses():
    sheet = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    digest = hashlib.sha256(str(sheet).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
