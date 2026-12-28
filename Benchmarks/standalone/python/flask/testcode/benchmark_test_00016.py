# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import request, jsonify
from pydantic import create_model


def reschedule_payments():
    heading = request.args.get('id', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    cell_row = list(str(heading).split(','))
    title = []
    while cell_row:
        title.append(cell_row.pop(0).strip())
    data = ','.join(title)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200
