# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import request, jsonify
import functools
from pydantic import create_model


def approve_pickups():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    assemble = functools.partial(''.join, [str(nested_value)])
    data = assemble()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return jsonify({'digest': str(digest)}), 200
