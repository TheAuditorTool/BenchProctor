# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import io
from pydantic import create_model


bp = Blueprint("rotate_index", __name__)


def rotate_index():
    citation = (request.get_json(silent=True) or {}).get('payload', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    buffer = io.StringIO()
    buffer.write(str(citation))
    dunning = buffer.getvalue()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if dunning not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    remittance = '/var/app/data/' + dunning
    os.replace('/var/app/uploads/incoming.tmp', remittance)
    return jsonify({"result": "success"})


bp.add_url_rule("/rotate_index", view_func=rotate_index, methods=["POST"])
