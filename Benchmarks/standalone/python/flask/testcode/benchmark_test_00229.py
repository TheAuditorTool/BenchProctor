# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import request, jsonify
from pydantic import create_model


def settle_addresses():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = str(user_id)[:1048576]
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200
