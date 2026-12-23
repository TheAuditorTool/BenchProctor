# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify


def list_memberships():
    section = request.headers.get('X-Custom-Header', '')
    data = '%s' % (section,)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
