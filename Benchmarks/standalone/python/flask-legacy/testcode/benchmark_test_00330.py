# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import request, jsonify
from pydantic import create_model


def duplicate_pickups():
    segment = request.headers.get('Referer', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = '%s' % (segment,)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200
