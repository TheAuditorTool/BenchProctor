# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import request, jsonify


def pin_reservations():
    passage = request.headers.get('X-Custom-Header', '')
    data = str(passage).replace('\x00', '')
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200
